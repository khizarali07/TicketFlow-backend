const Event = require("../Modals/event");

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find();
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events", error });
  }
};

exports.createEvent = async (req, res) => {
  const { name } = req.body;

  if (!name || !req.file) {
    return res
      .status(400)
      .json({ message: "Both name and PDF file are required." });
  }

  try {
    // Create a new event object
    const newEvent = new Event({
      name,
      pdf: req.file.path, // Cloudinary URL is stored in the `path` property
    });

    // Save the event to the database
    await newEvent.save();

    res
      .status(201)
      .json({ message: "Event created successfully", event: newEvent });
  } catch (error) {
    res.status(500).json({ message: "Error creating event", error });
  }
};

exports.updateEvent = async (req, res) => {
  const { id } = req.params;
  const { name } = req.body;

  // Handle the uploaded file (if provided)
  const { file } = req;

  try {
    // Build the update object
    const updateData = {
      name,
    };

    // If a new file is uploaded, update the PDF data
    if (file) {
      updateData.pdf = req.file.path;
    }

    // Update the event in the database
    const updatedEvent = await Event.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    if (!updatedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res
      .status(200)
      .json({ message: "Event updated successfully", event: updatedEvent });
  } catch (error) {
    res.status(500).json({ message: "Error updating event", error });
  }
};

exports.deleteEvent = async (req, res) => {
  const { id } = req.params;

  try {
    const deletedEvent = await Event.findByIdAndDelete(id);

    if (!deletedEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.status(200).json({ message: "Event deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting event", error });
  }
};
