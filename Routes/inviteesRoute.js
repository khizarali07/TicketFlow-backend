const express = require("express");
const {
  addInvitees,
  sendMessagesToInvitees,
} = require("../Controllers/inviteesController");
const router = express.Router();

router.post("/api/v1/invitees/add", addInvitees);
router.post("/api/v1/invitees/sendMessage", sendMessagesToInvitees);

module.exports = router;
