const axios = require('axios');

const uploadDataset = async (req, res) => {
  try {
    const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000';
    const { filename, file_data } = req.body;
    
    if (!filename || !file_data) {
      return res.status(400).json({ error: "filename and file_data are required." });
    }

    const response = await axios.post(`${FASTAPI_URL}/upload-dataset`, {
       filename,
       file_data
    });
    
    // Ensure the response isn't an error status from python
    if (response.data?.status === 'error') {
       return res.status(400).json({ error: response.data.message });
    }
    
    res.status(200).json(response.data);

  } catch (error) {
    console.error('FastAPI Upload Error:', error.message);
    res.status(500).json({ error: 'Failed to upload and process dataset.' });
  }
};

const getComparison = async (req, res) => {
  try {
    const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000';
    const response = await axios.get(`${FASTAPI_URL}/dataset-comparison`);
    res.status(200).json(response.data);
  } catch (error) {
    console.error('FastAPI Comparison Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch dataset comparison.' });
  }
};

module.exports = { uploadDataset, getComparison };
