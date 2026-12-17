const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const urlRoutes = require('./routes/url.routes');
const dashboardRoutes = require('./routes/dashboard.routes');

const urlController = require('./controllers/url.controller');

const {
  notFound,
  errorHandler
} = require('./middleware/error.middleware');

const app = express();

// View engine configuration
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));

// Main routes
app.get('/', (req, res) => {
  res.redirect('/dashboard');
});

app.use('/', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/u', urlRoutes);

// Root-level short URL redirect
// Example: http://localhost:5000/my-alias
app.get('/:shortId', urlController.redirect);

// 404 and error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
