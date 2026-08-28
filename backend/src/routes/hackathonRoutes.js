const express = require('express');
const router = express.Router();
const {
  getHackathons,
  getAllHackathonsAdmin,
  createHackathon,
  updateHackathon,
  deleteHackathon,
} = require('../controllers/hackathonController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getHackathons);
router.get('/admin/all', protect, getAllHackathonsAdmin);
router.post('/', protect, createHackathon);
router.put('/:id', protect, updateHackathon);
router.delete('/:id', protect, deleteHackathon);

module.exports = router;
