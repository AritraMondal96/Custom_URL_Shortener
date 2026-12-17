const Url = require('../models/url.model');

exports.index = async (req, res, next) => {
  try {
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

    res.render('dashboard/index', {
      title: 'Dashboard',
      user: req.user,
      urls: urlsWithStatus,
      totalClicks,
      error: null,
      success: req.query.created
        ? 'Your short link has been created.'
        : null,
      baseUrl: process.env.BASE_URL
    });
  } catch (error) {
    next(error);
  }
};
