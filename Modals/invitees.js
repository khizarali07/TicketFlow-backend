const mongoose = require("mongoose");

const inviteesSchema = new mongoose.Schema({
  phone: { type: Number, required: true },
});

const Invitees = mongoose.model("Invitees", inviteesSchema);

module.exports = Invitees;
