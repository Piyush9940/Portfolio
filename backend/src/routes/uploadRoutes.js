const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const { protect } = require('../middleware/authMiddleware');
const { uploadFile, uploadResume, getActiveResume } = require('../controllers/uploadController');

router.post('/', protect, upload.single('file'), uploadFile);
router.post('/resume', protect, upload.single('resume'), uploadResume);
router.get('/resume', getActiveResume);

module.exports = router;
