const express = require('express');
const router = express.Router();
const {
  getExperiences,
  getAllExperiencesAdmin,
  createExperience,
  updateExperience,
  deleteExperience,
} = require('../controllers/experienceController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getExperiences);
router.get('/admin/all', protect, getAllExperiencesAdmin);
router.post('/', protect, createExperience);
router.put('/:id', protect, updateExperience);
router.delete('/:id', protect, deleteExperience);

module.exports = router;
