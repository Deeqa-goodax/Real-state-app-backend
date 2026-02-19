const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/admin/register', authController.adminRegister);
router.post('/admin/login', authController.adminLogin);

router.post('/register', authController.userRegister);
router.post('/login', authController.userLogin);

module.exports = router;
