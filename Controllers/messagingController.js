const Template = require("../Modals/message");

// Create a new template
exports.createTemplate = async (req, res) => {
  const { name, message } = req.body;

  if (!name || !message) {
    return res.status(400).json({ error: "Name and message are required" });
  }

  try {
    const newTemplate = new Template({
      name,
      message,
    });

    await newTemplate.save();
    res.status(201).json({
      message: "Template created successfully!",
      template: newTemplate,
    });
  } catch (error) {
    console.error("Error creating template:", error);
    res.status(500).json({ error: "Failed to create template" });
  }
};

// Get all templates
exports.getTemplates = async (req, res) => {
  try {
    const templates = await Template.find();
    res.status(200).json({ templates });
  } catch (error) {
    console.error("Error fetching templates:", error);
    res.status(500).json({ error: "Failed to fetch templates" });
  }
};

// Edit an existing template
exports.updateTemplate = async (req, res) => {
  const { id } = req.params;
  const { name, message } = req.body;

  try {
    const template = await Template.findByIdAndUpdate(
      id,
      { name, message },
      { new: true }
    );
    if (!template) {
      return res.status(404).json({ error: "Template not found" });
    }
    res
      .status(200)
      .json({ message: "Template updated successfully!", template });
  } catch (error) {
    console.error("Error updating template:", error);
    res.status(500).json({ error: "Failed to update template" });
  }
};

// Delete a template
exports.deleteTemplate = async (req, res) => {
  const { id } = req.params;

  try {
    const template = await Template.findByIdAndDelete(id);
    if (!template) {
      return res.status(404).json({ error: "Template not found" });
    }
    res.status(200).json({ message: "Template deleted successfully!" });
  } catch (error) {
    console.error("Error deleting template:", error);
    res.status(500).json({ error: "Failed to delete template" });
  }
};
