const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const cloudinary = require('../config/cloudinary');
const auth = require('../middleware/auth');

const upload = multer({ dest: 'uploads/' });

// POST /api/upload (admin)
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');
    const result = await cloudinary.uploader.upload(req.file.path, { folder: 'santosh_garments' });
    try { fs.unlinkSync(req.file.path); } catch (e) {}
    res.json({ url: result.secure_url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Upload failed' });
  }
});

module.exports = router;
