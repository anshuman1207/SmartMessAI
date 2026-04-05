const express = require('express');
const router = express.Router();
const { predictDemand } = require('../controllers/predictController');
const verifyToken = require('../middleware/authMiddleware');
router.post('/', verifyToken, predictDemand);

module.exports = router;
