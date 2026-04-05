const axios = require('axios');

const simulateWhatIf = async (req, res) => {
  try {
    const FASTAPI_URL = process.env.FASTAPI_URL || 'http://localhost:8000';
    const { registered_students, weather, menu_type, weekday, event, attendance_variation } = req.body;
    
    // Pass simulation inputs (or fallbacks) to the predict backend
    const response = await axios.post(`${FASTAPI_URL}/predict`, {
       registered_students: registered_students || 500,
       weather: weather || 'Sunny',
       menu_type: menu_type || 'Special',
       weekday: weekday || 'Monday',
       event: event || 'None',
       attendance_variation: attendance_variation || 0
    });
    
    res.status(200).json({
      message: 'Simulation completed',
      simulated_inputs: req.body,
      result: response.data
    });
  } catch (error) {
    console.error('FastAPI Simulation Error:', error.message);
    res.status(500).json({ error: 'Failed to run simulation' });
  }
};

module.exports = { simulateWhatIf };
