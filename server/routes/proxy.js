const express = require('express');
const multer = require('multer');
const FormData = require('form-data');
const fetch = require('node-fetch');

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post('/resume-upload', upload.single('resume'), async (req, res) => {
  try {
    const { skill } = req.body;
    const file = req.file;

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Create FormData for n8n webhook
    const formData = new FormData();
    formData.append('resume', file.buffer, {
      filename: file.originalname,
      contentType: file.mimetype
    });
    formData.append('skill', skill);

    // Call n8n webhook
    const response = await fetch('https://stbsbm2521.app.n8n.cloud/webhook/b72c62c5-cb11-4001-8ad1-1fa978a9a6f5', {
      method: 'POST',
      body: formData,
      headers: formData.getHeaders()
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

module.exports = router;