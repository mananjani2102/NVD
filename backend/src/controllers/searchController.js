/**
 * @module controllers/search
 * @description Advanced search controller with multi-parameter CVE filtering. Supports keyword search, severity filtering, date ranges, and vendor/product queries.
 */
const Vulnerability = require('../models/Vulnerability');
const QueryBuilder = require('../services/queryBuilder');

const buildResponse = async (query, req, res, next) => {
  try {
    const builder = new QueryBuilder(query, req.query).paginate().sort().limitFields();
    const data = await builder.query.lean();
    
    res.json({
      success: true,
      count: data.length,
      data
    });
  }     // Catch and forward search errors to centralized error handler
catch (error) {
    next(error);
  }
};

exports.generalSearch = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    $or: [
      { cveId: regex },
      { 'descriptions.value': regex },
      { vulnStatus: regex },
      { sourceIdentifier: regex }
    ]
  });
  
  buildResponse(query, req, res, next);
};

// POST /api/search — execute multi-parameter vulnerability search with pagination
exports.searchByCwe = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    'weaknesses.description.value': regex
  });
  
  buildResponse(query, req, res, next);
};

exports.searchByVendor = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    'configurations.nodes.cpeMatch.criteria': regex
  });
  
  buildResponse(query, req, res, next);
};

exports.searchByProduct = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    'configurations.nodes.cpeMatch.criteria': regex
  });
  
  buildResponse(query, req, res, next);
};

exports.searchByReference = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    'references.url': regex
  });
  
  buildResponse(query, req, res, next);
};

exports.searchByVector = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    $or: [
      { 'metrics.cvssMetricV2.cvssData.accessVector': regex },
      { 'metrics.cvssMetricV31.cvssData.attackVector': regex },
      { 'metrics.cvssMetricV30.cvssData.attackVector': regex }
    ]
  });
  
  buildResponse(query, req, res, next);
};

exports.searchByStatus = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    vulnStatus: regex
  });
  
  buildResponse(query, req, res, next);
};

exports.searchBySeverity = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    $or: [
      { 'metrics.cvssMetricV2.baseSeverity': regex },
      { 'metrics.cvssMetricV31.cvssData.baseSeverity': regex },
      { 'metrics.cvssMetricV30.cvssData.baseSeverity': regex }
    ]
  });
  
  buildResponse(query, req, res, next);
};

exports.searchByDescription = async (req, res, next) => {
  const keyword = req.query.keyword || req.query.q;
  const regex = new RegExp(keyword, 'i');
  
  const query = Vulnerability.find({
    'descriptions.value': regex
  });
  
  buildResponse(query, req, res, next);
};
