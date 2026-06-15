/**
 * @module routes/search
 * @description Search route definitions for the advanced CVE query endpoint. Maps POST /api/search to the search controller.
 */
const express = require('express');
const {
  generalSearch,
  searchByCwe,
  searchByVendor,
  searchByProduct,
  searchByReference,
  searchByVector,
  searchByStatus,
  searchBySeverity,
  searchByDescription
} = require('../controllers/searchController');

const router = express.Router();

router.get('/', generalSearch);
router.get('/cwe', searchByCwe);
router.get('/vendor', searchByVendor);
router.get('/product', searchByProduct);
router.get('/reference', searchByReference);
router.get('/vector', searchByVector);
router.get('/status', searchByStatus);
router.get('/severity', searchBySeverity);
router.get('/description', searchByDescription);
router.get('/descriptions', searchByDescription);

router.options('*', (req, res) => {
  res.set('Allow', 'GET, OPTIONS');
  res.send();
});

module.exports = router;
