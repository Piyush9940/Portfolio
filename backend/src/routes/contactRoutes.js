const express = require('express');
const router = express.Router();
const {
  submitContact,
  getMessagesAdmin,
  updateMessageAdmin,
  deleteMessageAdmin,
} = require('../controllers/contactController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', submitContact);
router.get('/admin/all', protect, getMessagesAdmin);
router.put('/admin/:id', protect, updateMessageAdmin);
router.delete('/admin/:id', protect, deleteMessageAdmin);

module.exports = router;
