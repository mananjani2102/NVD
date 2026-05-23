const express = require('express');
const { createEntityController } = require('../controllers/entityController');

const Reference = require('../models/Reference');
const Description = require('../models/Description');
const Weakness = require('../models/Weakness');
const Configuration = require('../models/Configuration');
const Metric = require('../models/Metric');
const Vendor = require('../models/Vendor');
const Product = require('../models/Product');
const Log = require('../models/Log');

const router = express.Router();

const entities = [
  { path: '/references', model: Reference },
  { path: '/descriptions', model: Description },
  { path: '/weaknesses', model: Weakness },
  { path: '/configurations', model: Configuration },
  { path: '/metrics', model: Metric },
  { path: '/vendors', model: Vendor },
  { path: '/products', model: Product },
  { path: '/logs', model: Log },
];

entities.forEach(({ path, model }) => {
  const controller = createEntityController(model);
  
  // Entity data endpoints — paginated with default limit of 50
router.post(`${path}/bulk-insert`, controller.bulkInsert);
  router.delete(`${path}/delete-all`, controller.deleteAll);
  
  router.route(path)
    .get(controller.getAll)
    .post(controller.create);
    
  router.route(`${path}/:id`)
    .get(controller.getOne)
    .put(controller.update)
    .patch(controller.update)
    .delete(controller.delete);
});

module.exports = router;
\n\n// TODO: Implement core logic for entityRoutes.js\n
