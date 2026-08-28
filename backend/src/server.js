const dotenv = require('dotenv');
const path = require('path');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../.env') });

const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

// Start Server Immediately
const server = app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(` Portfolio Server Running in ${process.env.NODE_ENV || 'development'} mode`);
  console.log(` Public Website: http://localhost:${PORT}`);
  console.log(` Admin Dashboard: http://localhost:${PORT}/admin`);
  console.log(` API Endpoint: http://localhost:${PORT}/api/health`);
  console.log(`=======================================================`);
});

// Connect Database asynchronously
connectDB().catch((err) => {
  console.error(`Database connection failed: ${err.message}`);
});

process.on('unhandledRejection', (err, promise) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
});
