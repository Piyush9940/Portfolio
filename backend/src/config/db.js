const mongoose = require('mongoose');

let memoryServer = null;

const connectDB = async () => {
  // Disable Mongoose command buffering so queries don't hang for 10s if disconnected
  mongoose.set('bufferCommands', false);

  const primaryUri = process.env.MONGODB_URI;
  const localUri = 'mongodb://127.0.0.1:27017/piyush_portfolio';

  // 1. Attempt Primary MongoDB URI (Atlas or custom)
  if (primaryUri) {
    try {
      console.log('Connecting to Primary MongoDB (Atlas)...');
      const conn = await mongoose.connect(primaryUri, {
        serverSelectionTimeoutMS: 4000,
      });
      console.log(`=======================================================`);
      console.log(`✅ MongoDB Atlas Connected: ${conn.connection.host} / ${conn.connection.name}`);
      console.log(`=======================================================`);
      return conn;
    } catch (error) {
      console.warn(`=======================================================`);
      console.warn(`⚠️  Primary MongoDB Atlas Connection Failed: ${error.message}`);
      console.warn(`💡 Notice: If using MongoDB Atlas, verify your current IP is whitelisted in Atlas Network Access (0.0.0.0/0).`);
      console.warn(`=======================================================`);
    }
  }

  // 2. Attempt Local MongoDB Daemon
  try {
    console.log('Attempting Local MongoDB connection (mongodb://127.0.0.1:27017)...');
    const conn = await mongoose.connect(localUri, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`=======================================================`);
    console.log(`✅ Local MongoDB Connected: ${conn.connection.host} / ${conn.connection.name}`);
    console.log(`=======================================================`);
    return conn;
  } catch (error) {
    console.warn(`⚠️ Local MongoDB daemon is not running on 127.0.0.1:27017.`);
  }

  // 3. Fallback: Automatic In-Memory MongoDB Instance
  try {
    console.log('🚀 Attempting In-Memory MongoDB Server fallback...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    
    const createMemoryServerWithTimeout = Promise.race([
      MongoMemoryServer.create({ binary: { version: '6.0.14' } }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('In-memory MongoDB download timed out after 15s')), 15000)),
    ]);

    memoryServer = await createMemoryServerWithTimeout;
    const memoryUri = memoryServer.getUri();

    const conn = await mongoose.connect(memoryUri);
    console.log(`=======================================================`);
    console.log(`✅ Connected to In-Memory MongoDB: ${memoryUri}`);
    console.log(`🌱 Auto-seeding initial portfolio data...`);
    console.log(`=======================================================`);

    const seedDatabase = require('../../seed/seed');
    await seedDatabase(false);

    return conn;
  } catch (error) {
    console.warn(`=======================================================`);
    console.warn(`❌ In-Memory MongoDB fallback skipped: ${error.message}`);
    console.warn(`👉 Action Required to connect your database:`);
    console.warn(`   1. MongoDB Atlas (Cloud): Go to Atlas -> Security -> Network Access and add '0.0.0.0/0' (Allow Access from Anywhere).`);
    console.warn(`   2. Local MongoDB: Install MongoDB Community Server and start daemon on mongodb://127.0.0.1:27017.`);
    console.warn(`=======================================================`);
  }
};

module.exports = connectDB;

