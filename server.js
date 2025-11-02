const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

// MongoDB connection - Local MongoDB with MongoDB Compass
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/lms';
mongoose.connect(MONGODB_URI)
.then(() => console.log('Connected to local MongoDB at mongodb://localhost:27017/lms'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/courses', require('./routes/courses'));
app.use('/api/materials', require('./routes/materials'));

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
