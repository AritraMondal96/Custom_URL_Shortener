const { validationResult } = require('express-validator');
const Url = require('../models/url.model');
const { createUrl } = require('../services/url.service');
const validateUrl = require('../utils/validateUrl');

// Application routes that cannot be used as short aliases.
const RESERVED_ALIASES = new Set([
  'login',
  'register',
  'logout',
  'dashboard',
  'u',
  'api',
  'css',
  'js',
  'images',
  'favicon.ico'
]);

function validateExpiry(value) {
  if (!value) return null;

  const date = new Date(value);

  if (Number.isNaN(date.getTime()) || date <= new Date()) {
    return false;
  }

  return date;
}

function isValidAlias(alias) {
  return (
    /^[a-zA-Z0-9_-]{3,30}$/.test(alias) &&
    !RESERVED_ALIASES.has(alias.toLowerCase())
  );
}

// Shared dashboard rendering helper for validation errors.
async function renderDashboardWithError(req, res, message, statusCode = 400) {
  const urls = await Url.find({ user: req.user._id })
    .sort({ createdAt: -1 });

  const totalClicks = urls.reduce(
    (sum, url) => sum + url.visitHistory.length,
    0
  );

  const now = new Date();

  const urlsWithStatus = urls.map((url) => {
    const isExpired = url.expiresAt && url.expiresAt <= now;

    return {
      ...url.toObject(),
      status: isExpired ? 'Expired' : 'Active'
    };
  });

  return res.status(statusCode).render('dashboard/index', {
    title: 'Dashboard',
    user: req.user,
    urls: urlsWithStatus,
    totalClicks,
    error: message,
    success: null,
    baseUrl: process.env.BASE_URL
  });
}

// CREATE SHORT URL
exports.create = async (req, res, next) => {
  try {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return renderDashboardWithError(
        req,
        res,
        errors.array()[0].msg
      );
    }

    const { redirectURL, customAlias, expiresAt } = req.body;

    const alias = customAlias ? customAlias.trim() : '';

    if (!validateUrl(redirectURL)) {
      return renderDashboardWithError(
        req,
        res,
        'Enter a valid URL beginning with http:// or https://.'
      );
    }

    const expiry = validateExpiry(expiresAt);

    if (expiry === false) {
      return renderDashboardWithError(
        req,
        res,
        'Expiry date must be in the future.'
      );
    }

    if (alias && !isValidAlias(alias)) {
      return renderDashboardWithError(
        req,
        res,
        'Alias must be 3–30 characters, contain only letters, numbers, hyphens or underscores, and must not use a reserved route name.'
      );
    }

    await createUrl({
      redirectURL: redirectURL.trim(),
      userId: req.user._id,
      customAlias: alias || undefined,
      expiresAt: expiry
    });

    return res.redirect('/dashboard?created=1');

  } catch (error) {
    if (error.code === 11000) {
      return renderDashboardWithError(
        req,
        res,
        'This short ID is already in use. Please try another alias.',
        409
      );
    }

    next(error);
  }
};

// REDIRECT SHORT URL
exports.redirect = async (req, res, next) => {
  try {
    const url = await Url.findOne({
      shortId: req.params.shortId
    });

    if (!url) {
      return res.status(404).render('error', {
        title: 'Link not found',
        message: 'This short link does not exist.'
      });
    }

    if (url.expiresAt && url.expiresAt <= new Date()) {
      return res.status(410).render('error', {
        title: 'Link expired',
        message: 'This short link has expired.'
      });
    }

    url.visitHistory.push({
      visitedAt: new Date()
    });

    await url.save();

    return res.redirect(302, url.redirectURL);

  } catch (error) {
    next(error);
  }
};

// SHOW EDIT PAGE
exports.showEdit = async (req, res, next) => {
  try {
    const url = await Url.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!url) {
      return res.status(404).render('error', {
        title: 'Not found',
        message: 'URL not found or you do not own it.'
      });
    }

    return res.render('dashboard/edit', {
      title: 'Edit link',
      user: req.user,
      url
    });

  } catch (error) {
    next(error);
  }
};

// UPDATE SHORT URL
exports.update = async (req, res, next) => {
  try {
    const url = await Url.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!url) {
      return res.status(404).render('error', {
        title: 'Not found',
        message: 'URL not found or you do not own it.'
      });
    }

    const { redirectURL, customAlias, expiresAt } = req.body;

    const nextAlias = customAlias ? customAlias.trim() : '';

    if (!validateUrl(redirectURL)) {
      return res.status(400).render('error', {
        title: 'Invalid URL',
        message: 'Enter a valid URL beginning with http:// or https://.'
      });
    }

    if (nextAlias && !isValidAlias(nextAlias)) {
      return res.status(400).render('error', {
        title: 'Invalid alias',
        message: 'Alias must be 3–30 characters, contain only letters, numbers, hyphens or underscores, and must not use a reserved route name.'
      });
    }

    const expiry = validateExpiry(expiresAt);

    if (expiry === false) {
      return res.status(400).render('error', {
        title: 'Invalid expiry',
        message: 'Expiry date must be in the future.'
      });
    }

    if (
      nextAlias &&
      nextAlias !== url.shortId &&
      await Url.exists({ shortId: nextAlias })
    ) {
      return res.status(409).render('error', {
        title: 'Alias unavailable',
        message: 'That custom alias is already in use.'
      });
    }

    url.redirectURL = redirectURL.trim();

    if (nextAlias) {
      url.shortId = nextAlias;
    }

    url.expiresAt = expiry || null;

    await url.save();

    return res.redirect('/dashboard');

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).render('error', {
        title: 'Alias unavailable',
        message: 'That custom alias is already in use.'
      });
    }

    next(error);
  }
};

// DELETE SHORT URL
exports.remove = async (req, res, next) => {
  try {
    const deleted = await Url.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!deleted) {
      return res.status(404).render('error', {
        title: 'Not found',
        message: 'URL not found or you do not own it.'
      });
    }

    return res.redirect('/dashboard');

  } catch (error) {
    next(error);
  }
};

// URL ANALYTICS
exports.analytics = async (req, res, next) => {
  try {
    const url = await Url.findOne({
      _id: req.params.id,
      user: req.user._id
    });

    if (!url) {
      return res.status(404).render('error', {
        title: 'Not found',
        message: 'URL not found or you do not own it.'
      });
    }

    return res.render('dashboard/analytics', {
      title: 'Link analytics',
      user: req.user,
      url,
      baseUrl: process.env.BASE_URL
    });

  } catch (error) {
    next(error);
  }
};
