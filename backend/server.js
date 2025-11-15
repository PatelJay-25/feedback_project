const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const feedbackRoutes = require('./routes/feedback');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/feedback', feedbackRoutes);

const PORT = process.env.PORT || 5000;

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/feedback_db';

// Serverless-friendly mongoose connection caching
async function connectDB() {
  if (mongoose.connection && mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }
  return mongoose.connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
}

connectDB()
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err);
  });

// Basic root
app.get('/', (req, res) => {
  res.send({ message: 'Feedback API is running' });
});
