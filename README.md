# TicketFlow Backend

This is the backend server for TicketFlow, a comprehensive event management platform. It provides a robust RESTful API to handle all the business logic, data storage, and third-party integrations required for the application to function.

## ✨ Features

- **RESTful API**: A complete set of API endpoints for managing events, invitees, custom forms, and messaging.
- **Admin Authentication**: Secure authentication and authorization for administrators using JSON Web Tokens (JWT).
- **Database Integration**: Utilizes MongoDB with Mongoose for flexible and scalable data modeling and storage.
- **Cloud Media Management**: Integrated with Cloudinary for seamless image and file uploads.
- **Bulk SMS Notifications**: Leverages Twilio to send bulk SMS messages to all event invitees efficiently.
- **CSV Data Handling**: Supports bulk uploading of invitees by parsing `.csv` files.
- **Environment-Based Configuration**: Securely manages configuration and secrets using environment variables.

## 🛠️ Tech Stack

- **Framework**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (jsonwebtoken)
- **Password Hashing**: bcrypt.js
- **File Uploads**: Multer and Cloudinary
- **Messaging**: Twilio
- **Environment Variables**: dotenv
- **CORS**: cors

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- MongoDB (local or a cloud-based instance like MongoDB Atlas)

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    ```
2.  **Navigate to the backend directory:**
    ```bash
    cd backend
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Create a `config.env` file** in the root directory and add the following environment variables:

    ```env
    PORT=5000
    MONGO_URI=<YOUR_MONGODB_CONNECTION_STRING>
    JWT_SECRET=<YOUR_JWT_SECRET>
    JWT_EXPIRE=30d

    # Cloudinary Credentials
    CLOUDINARY_CLOUD_NAME=<YOUR_CLOUDINARY_CLOUD_NAME>
    CLOUDINARY_API_KEY=<YOUR_CLOUDINARY_API_KEY>
    CLOUDINARY_API_SECRET=<YOUR_CLOUDINARY_API_SECRET>

    # Twilio Credentials
    TWILIO_ACCOUNT_SID=<YOUR_TWILIO_ACCOUNT_SID>
    TWILIO_AUTH_TOKEN=<YOUR_TWILIO_AUTH_TOKEN>
    TWILIO_PHONE_NUMBER=<YOUR_TWILIO_PHONE_NUMBER>
    ```

5.  **Run the development server:**
    `bash
    npm run dev
    `
    The server will start on `http://localhost:5000`.

## 📂 API Routes

The API endpoints are structured as follows:

- `/api/admin`: Handles admin authentication (login, password reset).
- `/api/events`: Manages CRUD operations for events.
- `/api/forms`: Manages CRUD operations for custom forms.
- `/api/invitees`: Handles invitee management, including bulk CSV uploads.
- `/api/messaging`: Manages sending bulk SMS via Twilio.
