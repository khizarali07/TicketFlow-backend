const Invitees = require("../Modals/invitees");
const client = require("../Config/twilio");
exports.addInvitees = async (req, res) => {
  try {
    const { invitees } = req.body;

    // Validate the input
    if (!Array.isArray(invitees) || invitees.length === 0) {
      return res.status(400).json({ message: "Invalid data provided" });
    }

    // Remove all existing invitees from the database
    await Invitees.deleteMany({});

    // Add the new invitees
    const addedInvitees = await Invitees.insertMany(
      invitees.map((phone) => ({ phone }))
    );

    // Send a response
    res
      .status(201)
      .json({ message: "Invitees updated successfully", addedInvitees });
  } catch (error) {
    console.error("Error updating invitees:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const sendWhatsAppTemplateMessage = async (phoneNumber, formLink) => {
  try {
    const message = await client.messages.create({
      from: "whatsapp:+14155238886", // Twilio's WhatsApp sandbox number
      contentSid: "HXc8ae96688988409211609820fd4852b5", // Replace with your approved template SID
      contentVariables: JSON.stringify({
        1: formLink, // Dynamic user name
      }),
      to: `whatsapp:${phoneNumber}`,
    });

    console.log(`Message sent to ${phoneNumber} with SID: ${message.sid}`);
  } catch (error) {
    console.error(`Error sending message to ${phoneNumber}:`, error);
  }
};

exports.sendMessagesToInvitees = async (req, res) => {
  try {
    // Fetch all invitees from the database
    const invitees = await Invitees.find();

    if (invitees.length === 0) {
      return res.status(404).json({ message: "No invitees found" });
    }

    // Loop through invitees and send messages
    const formLink = req.body.formLink; // Replace with your actual form link

    await Promise.all(
      invitees.map((invitee) =>
        sendWhatsAppTemplateMessage(invitee.phone, formLink)
      )
    );

    res.status(200).json({ message: "Messages sent to all invitees" });
  } catch (error) {
    console.error("Error sending messages to invitees:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
