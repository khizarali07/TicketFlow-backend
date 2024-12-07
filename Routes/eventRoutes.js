const express = require("express");
const router = express.Router();
const eventController = require("../Controllers/eventController");
const upload = require("../Cloudinary/Upload");
const cloudinary = require("../Cloudinary/cloudinary");

// Get all events
router.get("/event/allevents", eventController.getAllEvents);

// Create a new event
router.post("/create", upload.single("pdf"), eventController.createEvent);

// Update an event by ID
router.put(
  "/event/:id",
  upload.single("pdf"), // Middleware to handle PDF upload
  eventController.updateEvent
);

// Delete an event by ID
router.delete("/event/:id", eventController.deleteEvent);

module.exports = router;
