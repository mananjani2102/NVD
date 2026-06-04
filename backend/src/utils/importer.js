const fs = require('fs');
const path = require('path');
const StreamArray = require('stream-json/streamers/StreamArray');
const { chain } = require('stream-chain');
const { parser } = require('stream-json');
const { pick } = require('stream-json/filters/Pick');
const mongoose = require('mongoose');
const Vulnerability = require('../models/Vulnerability');
const connectDB = require('../config/db');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const IMPORT_BATCH_SIZE = 1000;
const DATA_FILE_PATH = path.resolve(__dirname, '../../National Vulnerability Database.json');

const importData = async () => {
  await connectDB();
  
  console.log(`Starting data import from ${DATA_FILE_PATH}`);
  
  if (!fs.existsSync(DATA_FILE_PATH)) {
    console.error('Data file not found. Please ensure "National Vulnerability Database.json" is in the backend directory.');
    process.exit(1);
  }

  let batch = [];
  let totalProcessed = 0;
  let totalInserted = 0;

  
  
  const { streamArray } = require('stream-json/streamers/StreamArray');
  
  const pipeline = chain([
    fs.createReadStream(DATA_FILE_PATH),
    parser(),
    pick({ filter: 'vulnerabilities' }),
    streamArray()
  ]);

  const processBatch = async () => {
    if (batch.length === 0) return;
    
    const currentBatch = [...batch];
    batch = []; 

    try {
      
      const ops = currentBatch.map(item => {
        const cveData = item.value.cve;
        return {
          updateOne: {
            filter: { cveId: cveData.id },
            update: { $set: {
              cveId: cveData.id,
              sourceIdentifier: cveData.sourceIdentifier,
              published: cveData.published,
              lastModified: cveData.lastModified,
              vulnStatus: cveData.vulnStatus,
              descriptions: cveData.descriptions || [],
              metrics: cveData.metrics || {},
              weaknesses: cveData.weaknesses || [],
              configurations: cveData.configurations || [],
              references: cveData.references || [],
              evaluatorComment: cveData.evaluatorComment
            }},
            upsert: true
          }
        };
      });

      await Vulnerability.bulkWrite(ops, { ordered: false });
      totalInserted += ops.length;
      console.log(`Processed ${totalProcessed} records. Inserted/Updated ${totalInserted} so far.`);
    } catch (error) {
      console.error('Error processing batch:', error.message);
    }
  };

  pipeline.on('data', async (data) => {
    totalProcessed++;
    batch.push(data);

    if (batch.length >= IMPORT_BATCH_SIZE) {
      pipeline.pause(); 
      await processBatch();
      pipeline.resume(); 
    }
  });

  pipeline.on('end', async () => {
    if (batch.length > 0) {
      await processBatch();
    }
    console.log(`Import complete. Total Processed: ${totalProcessed}. Total Saved: ${totalInserted}`);
    mongoose.connection.close();
    process.exit(0);
  });

  pipeline.on('error', (err) => {
    console.error('Stream error:', err);
    mongoose.connection.close();
    process.exit(1);
  });
};


if (require.main === module) {
  importData();
}

module.exports = importData;
\n\n// TODO: Implement core logic for importer.js\n
