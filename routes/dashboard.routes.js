const router = require('express').Router();
const { protect } = require('../middleware/auth.middleware');
const dashboard = require('../controllers/dashboard.controller');
router.get('/', protect, dashboard.index);
module.exports = router;
