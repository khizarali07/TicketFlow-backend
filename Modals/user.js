const mongoose = require("mongoose");

const responseSchema = new mongoose.Schema({
  formId: { type: mongoose.Schema.Types.ObjectId, ref: "Form", required: true }, // Reference to the Form
  responses: { type: Object, required: true }, // Object to store responses (field-value pairs)
  status: {
    type: String,
    enum: ["pending", "registered", "failed"],
    default: "pending",
  }, // Store the registration status
  ticketStatus: {
    type: String,
    enum: ["pending", "Send"],
    default: "pending",
  },
});

const Response = mongoose.model("Response", responseSchema);

module.exports = Response;
