const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  pdf: {
    type: String, // Store the Cloudinary URL
    required: true,
  },
});

const Event = mongoose.model("Event", eventSchema);
module.exports = Event;
