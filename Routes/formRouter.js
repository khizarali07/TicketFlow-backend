const express = require("express");
const {
  createForm,
  getAllForms,
  getFormById,
  updateForm,
  deleteForm,
  submitResponse,
  getResponsesByFormId,
  sendTicket,
} = require("../Controllers/formController");

const router = express.Router();

// Define routes
router.post("/", createForm);
router.get("/", getAllForms);
router.get("/:id", getFormById);
router.put("/:id", updateForm);
router.delete("/:id", deleteForm);
router.post("/:id/responses", submitResponse);
router.post("/formResponses", getResponsesByFormId);
router.post("/send-message", sendTicket);

module.exports = router;
