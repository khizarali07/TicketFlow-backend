const express = require("express");
const { addInvitees } = require("../Controllers/inviteesController");
const router = express.Router();

router.post("/api/v1/invitees/add", addInvitees);

module.exports = router;
