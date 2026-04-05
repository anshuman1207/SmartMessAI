const express = require('express');
const router = express.Router();
const { optimizeWaste } = require('../controllers/optimizeController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/', verifyToken, optimizeWaste);

module.exports = router;
