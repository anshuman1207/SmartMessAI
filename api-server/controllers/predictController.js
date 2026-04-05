const axios = require('axios');

const predictDemand = async (req, res) => {
  try {
    const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000';

    // ✅ FIXED FORMAT TO MATCH FASTAPI EXPECTATIONS
    const payload = {
      weekday: req.body.weekday || req.body.day_of_week || 'Monday',
      menu_type: req.body.menu_type || req.body.meal_type || 'Basic',
      weather: req.body.weather || 'Sunny',
      registered_students: Number(req.body.registered_students) || 500,
      event: req.body.event || 'None',
      attendance_variation: Number(req.body.attendance_variation) || 0
    };

    console.log("FINAL PAYLOAD:", payload); // 🔍 IMPORTANT

    const response = await axios.post(`${FASTAPI_URL}/predict`, payload);

    res.status(200).json(response.data);

  } catch (error) {
    console.error(
      "FASTAPI ERROR FULL:",
      JSON.stringify(error.response?.data, null, 2)
    );

    res.status(500).json({
      success: false,
      error: "Failed to communicate with prediction service"
    });
  }
};

module.exports = { predictDemand };