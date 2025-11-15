const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// POST /api/feedback -> Add feedback
router.post('/', async (req, res) => {
  try {
    const { name, email, message, rating } = req.body;

    if (!name || !message) {
      return res.status(400).json({ error: 'Name and message are required.' });
    }

    const parsedRating = parseInt(rating, 10);
    if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      return res.status(400).json({ error: 'Rating must be an integer between 1 and 5.' });
    }

    const feedback = new Feedback({ name, email, message, rating: parsedRating });
    await feedback.save();
    res.status(201).json(feedback);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/feedback -> Fetch all feedback
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Optional: GET /api/feedback/stats -> analytics
router.get('/stats', async (req, res) => {
  try {
    const total = await Feedback.countDocuments();
    const agg = await Feedback.aggregate([
      { $group: { _id: null, avgRating: { $avg: '$rating' } } }
    ]);
    const avgRating = agg[0] ? Number(agg[0].avgRating.toFixed(2)) : 0;
    const positives = await Feedback.countDocuments({ rating: { $gte: 4 } });
    const negatives = await Feedback.countDocuments({ rating: { $lt: 3 } });

    res.json({ total, avgRating, positives, negatives });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
