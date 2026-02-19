const express = require('express');
const router = express.Router();
const messageController = require('../controllers/messageController');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.post('/contact', protect, messageController.contactOwner);
router.get('/', protect, adminOnly, messageController.getMessages);
router.get('/user', protect, messageController.getUserMessages);
router.put('/:id/status', protect, adminOnly, messageController.updateMessageStatus);
router.delete('/:id', protect, adminOnly, messageController.deleteMessage);
router.get('/report/homes', protect, adminOnly, messageController.getHomesWithMessages);

module.exports = router;