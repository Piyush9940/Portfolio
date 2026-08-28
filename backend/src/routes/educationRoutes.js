const express = require('express');
const router = express.Router();
const {
  getEducation,
  getAllEducationAdmin,
  createEducation,
  updateEducation,
  deleteEducation,
} = require('../controllers/educationController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getEducation);
router.get('/admin/all', protect, getAllEducationAdmin);
router.post('/', protect, createEducation);
router.put('/:id', protect, updateEducation);
router.delete('/:id', protect, deleteEducation);

module.exports = router;
