const Form = require("../Modals/form");
const Response = require("../Modals/user");

// Create Form
exports.createForm = async (req, res) => {
  const { name, fields } = req.body;

  try {
    // Create the form and get the generated _id
    const form = await Form.create({ name, fields });
    // Update the form's link field with the _id
    form.link = `http://localhost:5173/form/${form._id}`;
    await form.save();

    res.status(201).json(form);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get Single Form
exports.getFormById = async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ error: "Form not found" });
    res.json(form);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get All Forms
exports.getAllForms = async (req, res) => {
  try {
    const forms = await Form.find();
    res.json(forms);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Form
exports.updateForm = async (req, res) => {
  const { name, fields } = req.body;
  try {
    const form = await Form.findByIdAndUpdate(
      req.params.id,
      { name, fields },
      { new: true, runValidators: true }
    );
    if (!form) return res.status(404).json({ error: "Form not found" });
    res.json(form);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete Form
exports.deleteForm = async (req, res) => {
  try {
    const form = await Form.findByIdAndDelete(req.params.id);
    if (!form) return res.status(404).json({ error: "Form not found" });
    res.json({ message: "Form deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.submitResponse = async (req, res) => {
  const { id } = req.params; // formId from the route parameter
  const { formData } = req.body; // responses are sent from the frontend

  try {
    // Find the form by its ID
    const form = await Form.findById(id);
    if (!form) {
      return res.status(404).json({ error: "Form not found" });
    }

    // Create a new response object and store it in the database
    const newResponse = new Response({
      formId: form._id,
      responses: formData,
      status: "registered", // Mark status as 'registered' after successful form submission
    });

    // Save the response in the database
    await newResponse.save();

    // Send a success response
    res.status(201).json({
      message: "Response has been recorded!",
      response: newResponse,
    });
  } catch (err) {
    console.error("Error saving response:", err);
    res.status(500).json({ error: "Failed to save response" });
  }
};
