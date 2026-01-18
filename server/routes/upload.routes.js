const express = require("express");
const router = express.Router();
const fetch = require("node-fetch"); // node-fetch v3
const FormData = require("form-data");

const IMGBB_API_KEY = "0c7a84592216317dc484e9758f6d7a23"; // hide this in .env for production
const IMGBB_UPLOAD_URL = "https://api.imgbb.com/1/upload";

/**
 * Generic image upload endpoint
 * Accepts:
 *   - image_url (string)
 *   - or base64 string (from file or canvas)
 */
router.post("/imgbb", async (req, res) => {
  try {
 
    const { image } = req.body;

    if (!image) {
      return res.status(400).json({ success: false, message: "No image provided" });
    }

    // Create form-data for ImgBB
    const formData = new FormData();
    formData.append("image", image);

    // Optional: expiration or name
    // formData.append("expiration", "600"); // seconds
    // formData.append("name", "my_image_name");

    const response = await fetch(`${IMGBB_UPLOAD_URL}?key=${IMGBB_API_KEY}`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    console.log("ImgBB response:", data);

    if (!data.success) {
      return res.status(500).json({ success: false, message: "ImgBB upload failed", data });
    }

    // Return only the important data (URL, delete URL, etc.)
    res.json({
      success: true,
      url: data.data.url,          // direct image URL
      display_url: data.data.display_url,
      delete_url: data.data.delete_url,
    });

  } catch (error) {
    console.error("ImgBB upload error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
