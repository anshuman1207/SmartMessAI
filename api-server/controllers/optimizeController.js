const axios = require('axios');

const optimizeWaste = async (req, res) => {
  try {
    const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000';
    const response = await axios.post(`${FASTAPI_URL}/optimize`, req.body);

    res.status(200).json({
      success: true,
      requested_by: req.user.email,
      alert: response.data.alert,
      data: response.data
    });
  } catch (error) {
    console.error('FastAPI Optimization Error:', error.message);
    res.status(500).json({ error: 'Failed to communicate with optimization service' });
  }
};

module.exports = { optimizeWaste };