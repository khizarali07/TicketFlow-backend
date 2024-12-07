const express = require("express");
const router = express.Router();
const {
  createTemplate,
  getTemplates,
  updateTemplate,
  deleteTemplate,
} = require("../Controllers/messagingController");

// Route for creating a new template
router.post("/templates", createTemplate);
router.get("/temps/getAll", getTemplates);
router.put("/templates/:id", updateTemplate);
router.delete("/templates/:id", deleteTemplate);

module.exports = router;
