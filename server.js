const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const mongoose = require('mongoose');

// Import Contact model
const Contact = require('./models/Contact');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB connection URL
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/karnataka-tourism';

// Middleware
app.use(cors()); // Enable CORS for frontend communication
app.use(bodyParser.json()); // Parse JSON bodies
app.use(bodyParser.urlencoded({ extended: true })); // Parse URL-encoded bodies

// Serve static files (HTML, CSS, JS) from current directory
app.use(express.static(path.join(__dirname)));

// MongoDB Connection
async function connectToMongoDB() {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Connected to MongoDB successfully!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('⚠️  Server will continue running, but contact form will not work.');
    console.log('💡 To fix: Install and start MongoDB, or use MongoDB Atlas cloud service.');
  }
}

// Connect to MongoDB when server starts
connectToMongoDB();

// API Routes

// GET route to serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// POST route for contact form submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Validation (additional server-side validation)
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields (name, email, message) are required.'
      });
    }

    // Email validation (basic regex - Mongoose will also validate)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    // Check MongoDB connection
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database connection unavailable. Please try again later.'
      });
    }

    // Create new contact document
    const newContact = new Contact({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      ip: req.ip || req.connection.remoteAddress
    });

    // Save to MongoDB
    const savedContact = await newContact.save();

    // Log successful submission
    console.log(`✅ Contact saved: ${savedContact.name} (${savedContact.email})`);
    console.log(`📅 Date: ${savedContact.getFormattedDate()}`);
    console.log('---');

    // Send success response
    res.status(201).json({
      success: true,
      message: 'Thank you for your message! We\'ll get back to you soon.',
      data: {
        id: savedContact._id,
        timestamp: savedContact.createdAt
      }
    });

  } catch (error) {
    console.error('❌ Error saving contact:', error);

    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    // Handle duplicate key errors (if we add unique constraints later)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'This email has already been used to contact us.'
      });
    }

    // Generic server error
    res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.'
    });
  }
});

// GET route to retrieve all contact messages (admin view)
app.get('/api/admin/messages', async (req, res) => {
  try {
    // Check MongoDB connection
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database connection unavailable.'
      });
    }

    // Fetch all contacts, sorted by newest first
    const contacts = await Contact.find({})
      .sort({ createdAt: -1 })
      .select('-__v'); // Exclude version field

    const totalCount = await Contact.getCount();

    res.json({
      success: true,
      count: totalCount,
      messages: contacts
    });

  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving messages.'
    });
  }
});

// GET route alias for /api/messages (cleaner endpoint)
app.get('/api/messages', async (req, res) => {
  try {
    // Check MongoDB connection
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database connection unavailable.'
      });
    }

    // Fetch all contacts, sorted by newest first
    const contacts = await Contact.find({})
      .sort({ createdAt: -1 })
      .select('-__v'); // Exclude version field

    const totalCount = await Contact.getCount();

    res.json({
      success: true,
      count: totalCount,
      messages: contacts
    });

  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving messages.'
    });
  }
});

// Health check route with MongoDB status
app.get('/api/health', async (req, res) => {
  try {
    const mongoStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
    const totalMessages = mongoose.connection.readyState === 1 ? await Contact.getCount() : 0;

    res.json({
      success: true,
      message: 'Karnataka Tourism Explorer server is running!',
      timestamp: new Date().toISOString(),
      database: {
        status: mongoStatus,
        name: mongoose.connection.name || 'N/A'
      },
      stats: {
        totalMessages: totalMessages
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Health check failed.',
      error: error.message
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Something went wrong on the server.'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`🚀 Karnataka Tourism Explorer server is running!`);
  console.log(`📍 Server URL: http://localhost:${PORT}`);
  console.log(`📧 Contact API: POST http://localhost:${PORT}/api/contact`);
  console.log(`💬 Messages API: GET http://localhost:${PORT}/api/messages`);
  console.log(`📊 Admin messages: GET http://localhost:${PORT}/api/admin/messages`);
  console.log(`🏥 Health check: GET http://localhost:${PORT}/api/health`);
  console.log(`🗄️  Database: ${MONGODB_URI}`);
  console.log('---');
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server gracefully...');

  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed.');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error);
  }

  process.exit(0);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Something went wrong on the server.'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found.'
  });
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server gracefully...');

  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed.');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error);
  }

  process.exit(0);
});