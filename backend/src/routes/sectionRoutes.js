const express = require('express');
const router = express.Router();
const {
  getSections,
  getAllSectionsAdmin,
  updateSection,
  reorderSections,
} = require('../controllers/sectionController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getSections);
router.get('/admin/all', protect, getAllSectionsAdmin);
router.put('/reorder', protect, reorderSections);
router.put('/:id', protect, updateSection);

module.exports = router;
