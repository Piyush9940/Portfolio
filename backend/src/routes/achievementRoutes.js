const express = require('express');
const router = express.Router();
const {
  getAchievements,
  getAllAchievementsAdmin,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} = require('../controllers/achievementController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getAchievements);
router.get('/admin/all', protect, getAllAchievementsAdmin);
router.post('/', protect, createAchievement);
router.put('/:id', protect, updateAchievement);
router.delete('/:id', protect, deleteAchievement);

module.exports = router;
