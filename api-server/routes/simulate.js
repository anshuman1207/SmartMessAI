const express = require('express');
const router = express.Router();
const { simulateWhatIf } = require('../controllers/simulateController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/', verifyToken, simulateWhatIf);

module.exports = router;
