const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

async function protect(req, res, next) {
  try {
    const token = req.cookies?.token;

    if (!token) {
      res.clearCookie('token');
      return res.redirect('/login');
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId);

    if (!user) {
      res.clearCookie('token');
      return res.redirect('/login');
    }

    req.user = user;

    return next();
  } catch (error) {
    res.clearCookie('token');
    return res.redirect('/login');
  }
}

module.exports = { protect };
