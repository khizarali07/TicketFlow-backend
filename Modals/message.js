const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema({
  name: { type: String, required: true },
  message: { type: String, required: true },
});

const Template = mongoose.model("Template", templateSchema);

module.exports = Template;
