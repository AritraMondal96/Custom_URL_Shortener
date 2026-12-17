const router = require('express').Router();
const { body } = require('express-validator');

const { protect } = require('../middleware/auth.middleware');
const url = require('../controllers/url.controller');

// Create a short URL
router.post(
  '/',
  protect,
  [
    body('redirectURL')
      .trim()
      .notEmpty()
      .withMessage('Destination URL is required.')
  ],
  url.create
);

// Edit URL
router.get('/manage/:id/edit', protect, url.showEdit);
router.post('/manage/:id/edit', protect, url.update);

// URL Analytics
router.get('/manage/:id/analytics', protect, url.analytics);

// Delete URL
router.post('/manage/:id/delete', protect, url.remove);

module.exports = router;
