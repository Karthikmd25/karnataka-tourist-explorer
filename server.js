require('dotenv').config();

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');

// Import Contact model
const Contact = require('./models/Contact');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB connection URL
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/karnataka-tourism';

// ---------------------------------------------------------------------------
// Local file fallback storage.
// The contact form should work even when MongoDB isn't installed/running
// (e.g. local development, or a quick demo). If Mongo is unreachable, we
// still accept the message and store it in data/contacts.json so nothing
// is lost and the user always gets a success response instead of an error.
// ---------------------------------------------------------------------------
const DATA_DIR = path.join(__dirname, 'data');
const CONTACTS_FILE = path.join(DATA_DIR, 'contacts.json');

function ensureLocalStore() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(CONTACTS_FILE)) fs.writeFileSync(CONTACTS_FILE, '[]', 'utf8');
}

function readLocalContacts() {
  try {
    ensureLocalStore();
    const raw = fs.readFileSync(CONTACTS_FILE, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('⚠️  Could not read local contacts file:', err.message);
    return [];
  }
}

function appendLocalContact(contact) {
  ensureLocalStore();
  const contacts = readLocalContacts();
  contacts.unshift(contact); // newest first
  fs.writeFileSync(CONTACTS_FILE, JSON.stringify(contacts, null, 2), 'utf8');
  return contact;
}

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
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ Connected to MongoDB successfully!');
    console.log(`📊 Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    console.log('⚠️  MongoDB is unavailable — the contact form will fall back to local file storage (data/contacts.json) so it keeps working.');
    console.log('💡 To use MongoDB instead: install/start MongoDB locally, or set MONGODB_URI to a MongoDB Atlas connection string.');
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
    const { name, email, message } = req.body || {};

    // Validation (additional server-side validation)
    if (!name || !name.trim() || !email || !email.trim() || !message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: 'All fields (name, email, message) are required.'
      });
    }

    // Email validation (basic regex - Mongoose will also validate)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanMessage = message.trim();
    const ip = req.ip || (req.connection && req.connection.remoteAddress) || '';

    // Prefer MongoDB when it's connected
    if (mongoose.connection.readyState === 1) {
      try {
        const newContact = new Contact({ name: cleanName, email: cleanEmail, message: cleanMessage, ip });
        const savedContact = await newContact.save();

        console.log(`✅ Contact saved to MongoDB: ${savedContact.name} (${savedContact.email})`);

        return res.status(201).json({
          success: true,
          message: "Thank you for your message! We'll get back to you soon.",
          storage: 'database',
          data: { id: savedContact._id, timestamp: savedContact.createdAt }
        });
      } catch (dbError) {
        console.error('❌ MongoDB save failed, falling back to local storage:', dbError.message);
        // Fall through to local file storage below rather than failing the request
      }
    }

    // Fallback: MongoDB unavailable (or the save failed) — store locally instead
    // of showing the user an error. Nothing is lost, and it can be imported
    // into MongoDB later once it's set up.
    const localContact = {
      id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: cleanName,
      email: cleanEmail,
      message: cleanMessage,
      ip,
      createdAt: new Date().toISOString()
    };
    appendLocalContact(localContact);
    console.log(`✅ Contact saved locally (MongoDB unavailable): ${cleanName} (${cleanEmail})`);

    return res.status(201).json({
      success: true,
      message: "Thank you for your message! We'll get back to you soon.",
      storage: 'local',
      data: { id: localContact.id, timestamp: localContact.createdAt }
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

    // Even on an unexpected error, try the local fallback once more before giving up
    try {
      const { name, email, message } = req.body || {};
      if (name && email && message) {
        const localContact = {
          id: `local_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
          name: name.trim(),
          email: email.trim().toLowerCase(),
          message: message.trim(),
          ip: req.ip || '',
          createdAt: new Date().toISOString()
        };
        appendLocalContact(localContact);
        return res.status(201).json({
          success: true,
          message: "Thank you for your message! We'll get back to you soon.",
          storage: 'local',
          data: { id: localContact.id, timestamp: localContact.createdAt }
        });
      }
    } catch (fallbackError) {
      console.error('❌ Local fallback also failed:', fallbackError.message);
    }

    res.status(500).json({
      success: false,
      message: 'Internal server error. Please try again later.'
    });
  }
});

// GET route to retrieve all contact messages (admin view).
// Combines MongoDB (if connected) with any locally-stored fallback messages.
async function fetchAllMessages() {
  let dbMessages = [];
  if (mongoose.connection.readyState === 1) {
    dbMessages = await Contact.find({}).sort({ createdAt: -1 }).select('-__v').lean();
  }
  const localMessages = readLocalContacts();
  const combined = [...dbMessages, ...localMessages].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  return combined;
}

app.get('/api/admin/messages', async (req, res) => {
  try {
    const messages = await fetchAllMessages();
    res.json({ success: true, count: messages.length, messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ success: false, message: 'Error retrieving messages.' });
  }
});

// GET route alias for /api/messages (cleaner endpoint)
app.get('/api/messages', async (req, res) => {
  try {
    const messages = await fetchAllMessages();
    res.json({ success: true, count: messages.length, messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ success: false, message: 'Error retrieving messages.' });
  }
});

// Health check route with MongoDB status
app.get('/api/health', async (req, res) => {
  try {
    const mongoConnected = mongoose.connection.readyState === 1;
    const messages = await fetchAllMessages();

    res.json({
      success: true,
      message: 'Karnataka Tourism Explorer server is running!',
      timestamp: new Date().toISOString(),
      database: {
        status: mongoConnected ? 'connected' : 'disconnected (using local file fallback)',
        name: mongoConnected ? mongoose.connection.name : 'N/A'
      },
      stats: {
        totalMessages: messages.length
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