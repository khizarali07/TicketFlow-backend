const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const adminRouter = require("./Routes/adminRoute.js");
const formRouter = require("./Routes/formRouter");
const messageRouter = require("./Routes/messagingRouter");
const eventRoutes = require("./Routes/eventRoutes");
const inviteesRoutes = require("./Routes/inviteesRoute");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose
  .connect(process.env.DATABASE)
  .then(() => console.log("DB connection successful!"))
  .catch((err) => {
    console.error("DB connection error:", err.message);
    // Keep the API process available so the health route can report database readiness.
  });

app.get("/", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    status: connected ? "ok" : "degraded",
    service: "TicketFlow API",
    database: connected ? "connected" : "disconnected",
  });
});
app.use("/api/v1", adminRouter);
app.use("/api/v1", formRouter);
app.use("/api/v1", messageRouter);
app.use("/api/v1", eventRoutes);
app.use("/", inviteesRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`App running on port ${PORT}...`);
});



