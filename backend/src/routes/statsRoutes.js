const express = require('express');
const {
  getTotalVulnerabilities,
  getHighSeverityCount,
  getLowSeverityCount,
  getNetworkVulnerabilitiesCount,
  getSqlInjectionCount,
  getCweCount,
  getVendorCount,
  getProductCount,
  getAverageScore,
  getHighestScore
} = require('../controllers/statsController');

const router = express.Router();

// Statistics endpoints — consider adding response cache middleware
router.get('/total-vulnerabilities', getTotalVulnerabilities);
router.get('/high-severity', getHighSeverityCount);
router.get('/low-severity', getLowSeverityCount);
router.get('/network-vulnerabilities', getNetworkVulnerabilitiesCount);
router.get('/sql-injection', getSqlInjectionCount);
router.get('/cwe-count', getCweCount);
router.get('/vendor-count', getVendorCount);
router.get('/product-count', getProductCount);
router.get('/average-score', getAverageScore);
router.get('/highest-score', getHighestScore);

router.options('*', (req, res) => {
  res.set('Allow', 'GET, OPTIONS, HEAD');
  res.send();
});

router.head('/total-vulnerabilities', async (req, res, next) => {
  try {
    const total = await require('../models/Vulnerability').countDocuments();
    res.set('X-Total-Count', total);
    res.status(200).end();
  } catch (error) { next(error); }
});

module.exports = router;
\n\n// TODO: Implement core logic for statsRoutes.js\n
