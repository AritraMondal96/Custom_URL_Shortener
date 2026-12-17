function notFound(req, res) {
  return res.status(404).render('error', {
    title: 'Not found',
    message: 'The page you requested does not exist.',
  });
}

function errorHandler(err, req, res, next) {
  console.error(err);

  const status = err.statusCode || 500;

  const message =
    process.env.NODE_ENV === 'production' && status === 500
      ? 'Something went wrong. Please try again.'
      : err.message || 'Something went wrong. Please try again.';

  if (res.headersSent) {
    return next(err);
  }

  if (req.accepts('html')) {
    return res.status(status).render('error', {
      title: 'Error',
      message,
    });
  }

  return res.status(status).json({
    success: false,
    message,
  });
}

module.exports = { notFound, errorHandler };
