const Invitees = require("../Modals/invitees");
exports.addInvitees = async (req, res) => {
  try {
    const { invitees } = req.body;
    if (!Array.isArray(invitees) || invitees.length === 0) {
      return res.status(400).json({ message: "Invalid data provided" });
    }

    const addedInvitees = await Invitees.insertMany(
      invitees.map((phone) => ({ phone }))
    );

    res
      .status(201)
      .json({ message: "Invitees added successfully", addedInvitees });
  } catch (error) {
    console.error("Error adding invitees:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};
