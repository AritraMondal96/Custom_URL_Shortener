const router = require('express').Router();
const { body } = require('express-validator');
const auth = require('../controllers/auth.controller');

router.get('/register', auth.showRegister);
router.post('/register', [body('name').trim().notEmpty().withMessage('Name is required.'), body('email').isEmail().withMessage('Enter a valid email.'), body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters.')], auth.register);
router.get('/login', auth.showLogin);
router.post('/login', [body('email').isEmail().withMessage('Enter a valid email.'), body('password').notEmpty().withMessage('Password is required.')], auth.login);
router.post('/logout', auth.logout);
module.exports = router;
