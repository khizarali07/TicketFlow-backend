const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("./cloudinary"); // Path to your Cloudinary config

// Configure Cloudinary storage for Multer
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "pdf-uploads", // Folder name in your Cloudinary account
    resource_type: "raw", // Resource type to handle non-image files like PDFs
  },
});

// Set up Multer
const upload = multer({ storage });

module.exports = upload;
