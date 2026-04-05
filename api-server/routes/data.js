const express = require('express');
const router = express.Router();
const { uploadDataset, getComparison } = require('../controllers/dataController');
const verifyToken = require('../middleware/authMiddleware');

router.post('/upload', verifyToken, uploadDataset);
router.get('/comparison', verifyToken, getComparison);

module.exports = router;
