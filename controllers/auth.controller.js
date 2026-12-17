const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

function setTokenCookie(res, userId) {
  const token = jwt.sign(
    { userId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );

  res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000
  });
}

exports.showRegister = (req, res) => {
  res.render('auth/register', {
    title: 'Create account',
    error: null
  });
};

exports.showLogin = (req, res) => {
  res.render('auth/login', {
    title: 'Login',
    error: null
  });
};

exports.register = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render('auth/register', {
        title: 'Create account',
        error: errors.array()[0].msg
      });
    }

    const name = req.body.name.trim();
    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    if (await User.exists({ email })) {
      return res.status(409).render('auth/register', {
        title: 'Create account',
        error: 'An account with this email already exists.'
      });
    }

    const user = await User.create({
      name,
      email,
      password
    });

    setTokenCookie(res, user._id);

    return res.redirect('/dashboard');

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).render('auth/register', {
        title: 'Create account',
        error: 'An account with this email already exists.'
      });
    }

    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render('auth/login', {
        title: 'Login',
        error: errors.array()[0].msg
      });
    }

    const email = req.body.email.trim().toLowerCase();
    const password = req.body.password;

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).render('auth/login', {
        title: 'Login',
        error: 'Invalid email or password.'
      });
    }

    setTokenCookie(res, user._id);

    return res.redirect('/dashboard');

  } catch (error) {
    next(error);
  }
};

exports.logout = (req, res) => {
  res.clearCookie('token', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/'
  });

  return res.redirect('/login');
};
