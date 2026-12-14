# TicketFlow Backend

Node.js and Express API for TicketFlow events, registration forms, invitees, messaging, and administration. It uses MongoDB, Nodemailer, Twilio, and Cloudinary integrations.

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env` and set the database, JWT, mail, and Cloudinary values needed for the features you use.
3. Start the server with `npm start`.

The server reads configuration from environment variables. `.env` is local-only and excluded from Git. Configure the same variables in Vercel for deployment.

## API

The root endpoint returns a basic status message. Most routes are mounted under `/api/v1`; invitee routes are mounted at `/`. Route definitions are in `Routes/`.

The root health route returns HTTP 200 when MongoDB is connected and HTTP 503 when it is unavailable.
