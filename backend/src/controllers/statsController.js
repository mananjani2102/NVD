const Vulnerability = require('../models/Vulnerability');

exports.getTotalVulnerabilities = async (req, res, next) => {
  try {
    const total = await Vulnerability.countDocuments();
    res.json({ success: true, data: { total } });
  } catch (error) { next(error); }
};

exports.getHighSeverityCount = async (req, res, next) => {
  try {
    const count = await Vulnerability.countDocuments({
      $or: [
        { 'metrics.cvssMetricV2.baseSeverity': 'HIGH' },
        { 'metrics.cvssMetricV31.cvssData.baseSeverity': 'HIGH' },
        { 'metrics.cvssMetricV30.cvssData.baseSeverity': 'HIGH' }
      ]
    });
    res.json({ success: true, data: { count } });
  } catch (error) { next(error); }
};

exports.getLowSeverityCount = async (req, res, next) => {
  try {
    const count = await Vulnerability.countDocuments({
      $or: [
        { 'metrics.cvssMetricV2.baseSeverity': 'LOW' },
        { 'metrics.cvssMetricV31.cvssData.baseSeverity': 'LOW' },
        { 'metrics.cvssMetricV30.cvssData.baseSeverity': 'LOW' }
      ]
    });
    res.json({ success: true, data: { count } });
  } catch (error) { next(error); }
};

exports.getNetworkVulnerabilitiesCount = async (req, res, next) => {
  try {
    const count = await Vulnerability.countDocuments({
      $or: [
        { 'metrics.cvssMetricV2.cvssData.accessVector': 'NETWORK' },
        { 'metrics.cvssMetricV31.cvssData.attackVector': 'NETWORK' },
        { 'metrics.cvssMetricV30.cvssData.attackVector': 'NETWORK' }
      ]
    });
    res.json({ success: true, data: { count } });
  } catch (error) { next(error); }
};

exports.getSqlInjectionCount = async (req, res, next) => {
  try {
    const count = await Vulnerability.countDocuments({
      'descriptions.value': /SQL/i
    });
    res.json({ success: true, data: { count } });
  } catch (error) { next(error); }
};

exports.getCweCount = async (req, res, next) => {
  try {
    const stats = await Vulnerability.aggregate([
      { $unwind: '$weaknesses' },
      { $unwind: '$weaknesses.description' },
      { $group: { _id: '$weaknesses.description.value', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);
    res.json({ success: true, data: stats });
  } catch (error) { next(error); }
};

exports.getVendorCount = async (req, res, next) => {
  try {
    const stats = await Vulnerability.aggregate([
      { $unwind: '$configurations' },
      { $unwind: '$configurations.nodes' },
      { $unwind: '$configurations.nodes.cpeMatch' },
      { 
        $group: { 
          _id: { $arrayElemAt: [{ $split: ['$configurations.nodes.cpeMatch.criteria', ':'] }, 3] },
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);
    res.json({ success: true, data: stats });
  } catch (error) { next(error); }
};

exports.getProductCount = async (req, res, next) => {
  try {
    const stats = await Vulnerability.aggregate([
      { $unwind: '$configurations' },
      { $unwind: '$configurations.nodes' },
      { $unwind: '$configurations.nodes.cpeMatch' },
      { 
        $group: { 
          _id: { $arrayElemAt: [{ $split: ['$configurations.nodes.cpeMatch.criteria', ':'] }, 4] },
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 20 }
    ]);
    res.json({ success: true, data: stats });
  } catch (error) { next(error); }
};

exports.getAverageScore = async (req, res, next) => {
  try {
    const stats = await Vulnerability.aggregate([
      {
        $project: {
          score: {
            $ifNull: [
              { $arrayElemAt: ['$metrics.cvssMetricV31.cvssData.baseScore', 0] },
              {
                $ifNull: [
                  { $arrayElemAt: ['$metrics.cvssMetricV30.cvssData.baseScore', 0] },
                  { $arrayElemAt: ['$metrics.cvssMetricV2.cvssData.baseScore', 0] }
                ]
              }
            ]
          }
        }
      },
      { $match: { score: { $ne: null } } },
      { $group: { _id: null, averageScore: { $avg: '$score' } } }
    ]);
    res.json({ success: true, data: stats[0] });
  } catch (error) { next(error); }
};

exports.getHighestScore = async (req, res, next) => {
  try {
    const stats = await Vulnerability.aggregate([
      {
        $project: {
          cveId: 1,
          score: {
            $ifNull: [
              { $arrayElemAt: ['$metrics.cvssMetricV31.cvssData.baseScore', 0] },
              {
                $ifNull: [
                  { $arrayElemAt: ['$metrics.cvssMetricV30.cvssData.baseScore', 0] },
                  { $arrayElemAt: ['$metrics.cvssMetricV2.cvssData.baseScore', 0] }
                ]
              }
            ]
          }
        }
      },
      { $sort: { score: -1 } },
      { $limit: 1 }
    ]);
    if (!stats || stats.length === 0 || stats[0].score == null) {
        const doc = await Vulnerability.findOne().sort({ 'metrics.cvssMetricV2.cvssData.baseScore': -1 }).lean();
        return res.json({ success: true, data: doc });
    }
    res.json({ success: true, data: stats[0] });
  } catch (error) { next(error); }
};
\n\n// TODO: Implement core logic for statsController.js\n
