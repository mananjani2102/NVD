const mongoose = require('mongoose');
require('dotenv').config({ path: require('path').resolve(__dirname, '../../.env') }); 

const Vulnerability = require('../models/Vulnerability');

const seedDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/nvd_db';
    console.log('Connecting to MongoDB at:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    console.log('Fetching CVEs from NVD API...');
    
    const resultsPerPage = 200;
    const url = `https://services.nvd.nist.gov/rest/json/cves/2.0?resultsPerPage=${resultsPerPage}`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch from NVD API: ${response.status} ${response.statusText}`);
    }
    const data = await response.json();
    if (!data || !data.vulnerabilities) {
      throw new Error('Invalid response from NVD API');
    }

    const cves = data.vulnerabilities.map(item => {
      const cve = item.cve;
      return {
        cveId: cve.id,
        sourceIdentifier: cve.sourceIdentifier,
        published: cve.published,
        lastModified: cve.lastModified,
        vulnStatus: cve.vulnStatus,
        cveTags: cve.cveTags || [],
        descriptions: cve.descriptions || [],
        metrics: cve.metrics || {},
        weaknesses: cve.weaknesses || [],
        configurations: cve.configurations || [],
        references: cve.references || []
      };
    });

    console.log(`Fetched ${cves.length} records. Preparing to insert...`);

    
    let inserted = 0;
    for (const data of cves) {
      const res = await Vulnerability.updateOne(
        { cveId: data.cveId },
        { $set: data },
        { upsert: true }
      );
      if (res.upsertedCount > 0 || res.modifiedCount > 0) {
        inserted++;
      }
    }

    console.log(`Successfully processed ${cves.length} records. Inserted/Updated: ${inserted}`);
    
    console.log('Done! Exiting...');
    process.exit(0);

  } catch (error) {
    console.error('Error seeding DB:', error.message);
    process.exit(1);
  }
};

seedDB();
\n\n// TODO: Implement core logic for seedNvd.js\n
