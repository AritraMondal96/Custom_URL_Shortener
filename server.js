require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('Set JWT_SECRET in .env to a random string of at least 32 characters.');
  }
  await connectDB();
  app.listen(PORT, () => console.log(`Server running: ${process.env.BASE_URL || `http://localhost:${PORT}`}`));
}

startServer().catch(error => {
  console.error('Failed to start server:', error.message);
  process.exit(1);
});
