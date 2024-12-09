const accountSid = "AC9fdb777c2ee51bf624c05109a7024277"; // Replace with your Twilio Account SID
const authToken = "fb7997bcf9d9ab8fde14ee50b30f5ac2"; // Replace with your Twilio Auth Token
const client = require("twilio")(accountSid, authToken);

module.exports = client;
