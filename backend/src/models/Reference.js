const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  cveId: { type: String, required: true },
  data: { type: mongoose.Schema.Types.Mixed }
}, { strict: false, timestamps: true });
module.exports = mongoose.model('Reference', schema);
\n\n// TODO: Implement core logic for Reference.js\n
