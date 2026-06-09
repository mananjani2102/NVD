/**
 * @module controllers/entity
 * @description Entity controller for accessing related vulnerability data. Provides endpoints for products, vendors, weaknesses, and references.
 */
const QueryBuilder = require('../services/queryBuilder');

exports.createEntityController = (Model) => {
  return {
    getAll: async (req, res, next) => {
      try {
        const builder = new QueryBuilder(Model.find(), req.query)
          .filter()
          .sort()
          .limitFields()
          .paginate();
        
        const data = await builder.query.lean();
        const countBuilder = new QueryBuilder(Model.find(), req.query).filter();
        const total = await countBuilder.query.countDocuments();

        res.json({
          success: true,
          count: data.length,
          total,
          data
        });
      } catch (error) {
        next(error);
      }
    },

    getOne: async (req, res, next) => {
      try {
        const data = await Model.findById(req.params.id).lean();
        if (!data) {
          return res.status(404).json({ success: false, message: 'Resource not found' });
        }
        res.json({ success: true, data });
      } catch (error) {
        next(error);
      }
    },

    create: async (req, res, next) => {
      try {
        const newData = await Model.create(req.body);
        res.status(201).json({ success: true, data: newData });
      } catch (error) {
        next(error);
      }
    },

    update: async (req, res, next) => {
      try {
        const updatedData = await Model.findByIdAndUpdate(req.params.id, req.body, {
          new: true,
          runValidators: true
        });
        if (!updatedData) {
          return res.status(404).json({ success: false, message: 'Resource not found' });
        }
        res.json({ success: true, data: updatedData });
      } catch (error) {
        next(error);
      }
    },

    delete: async (req, res, next) => {
      try {
        const deletedData = await Model.findByIdAndDelete(req.params.id);
        if (!deletedData) {
          return res.status(404).json({ success: false, message: 'Resource not found' });
        }
        res.json({ success: true, message: 'Resource deleted successfully' });
      } catch (error) {
        next(error);
      }
    },

    deleteAll: async (req, res, next) => {
      try {
        await Model.deleteMany();
        res.json({ success: true, message: 'All records deleted successfully' });
      } catch (error) {
        next(error);
      }
    },

    bulkInsert: async (req, res, next) => {
      try {
        const data = req.body;
        if (!Array.isArray(data)) {
          return res.status(400).json({ success: false, message: 'Data must be an array' });
        }
        const insertedData = await Model.insertMany(data);
        res.status(201).json({ success: true, count: insertedData.length, data: insertedData });
      } catch (error) {
        next(error);
      }
    }
  };
};
