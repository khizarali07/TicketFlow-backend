const Form = require("../Modals/form");
const Response = require("../Modals/user");
const client = require("../Config/twilio");

// Create Form
exports.createForm = async (req, res) => {
  const { name, fields } = req.body;

  try {
    // Create the form and get the generated _id
    const form = await Form.create({ name, fields });
    // Update the form's link field with the _id
    form.link = `https://ticket-flow-frontend.vercel.app/form/${form._id}`; // form Link from Frontend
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

// Controller to fetch all responses for a specific form ID
exports.getResponsesByFormId = async (req, res) => {
  const { formId } = req.body;

  try {
    // Validate that formId is provided
    if (!formId) {
      return res.status(400).json({ message: "Form ID is required." });
    }

    // Fetch responses with the provided formId
    const responses = await Response.find({ formId });

    return res.status(200).json({ success: true, responses });
  } catch (error) {
    console.error("Error fetching responses:", error);
    return res
      .status(500)
      .json({ message: "Server error. Please try again later." });
  }
};

const sendWhatsAppTemplateMessageWithMedia = async (phoneNumber, mediaUrl) => {
  try {
    const message = await client.messages.create({
      from: "whatsapp:+14155238886", // Twilio's WhatsApp sandbox number
      contentSid: "HX13b47c8018dd11690b40dc99d4ef67e4", // Replace with your approved template SID
      contentVariables: JSON.stringify({
        1: phoneNumber, // Dynamic user form link (or any other dynamic text content)
        2: mediaUrl, // Dynamic media URL (PDF or image URL)
      }),
      to: `whatsapp:${phoneNumber}`,
    });

    console.log(`Message sent to ${phoneNumber} with SID: ${message.sid}`);
  } catch (error) {
    console.error(`Error sending message to ${phoneNumber}:`, error);
  }
};

exports.sendTicket = async (req, res) => {
  const { selectedRows, selectedEvent } = req.body; // Get phone numbers and PDF URL from request body

  // Log the data to check if it's correct
  console.log("Numbers:", selectedRows);
  console.log("Pdf:", selectedEvent);

  const url = selectedEvent;

  // Extracting the ID using split
  const parts = url.split("/");
  const fileId = parts[parts.length - 1]; // The last part of the URL is the ID

  console.log(fileId); // Output: dfjkqvqku76hisujbcrf

  try {
    // Loop through the phone numbers and send the ticket

    for (const phoneNumber of selectedRows) {
      // Find the response using the phone number
      const response = await Response.findOne({
        "responses.Phone": phoneNumber,
        // ticketStatus: "pending", // Ensure only responses with "pending" ticketStatus are processed
      });

      if (response) {
        // Step 2: Send the WhatsApp message with the fileId (extracted from the URL)
        await sendWhatsAppTemplateMessageWithMedia(phoneNumber, fileId);

        // Step 3: Update ticketStatus to "Sent" after successfully sending the message
        response.ticketStatus = "Send";
        await response.save(); // Save the updated response

        console.log(`Ticket sent to ${phoneNumber}`);
      } else {
        console.log(`No pending ticket found for ${phoneNumber}`);
      }
    }

    console.log("All pending tickets have been processed.");
    // Send success response
    return res.status(200).json({ message: "Tickets sent successfully!" });
  } catch (error) {
    // Handle any errors and send a response
    console.error("Error sending tickets:", error);
    return res
      .status(500)
      .json({ error: "Error sending tickets.", details: error.message });
  }
};
