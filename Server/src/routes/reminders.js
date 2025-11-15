const express = require('express');
const router = express.Router();
const Reminder = require('../models/Reminder');
const auth = require('../middleware/auth');

// Get all reminders for logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const reminders = await Reminder.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(reminders);
  } catch (error) {
    console.error('Error fetching reminders:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new reminder
router.post('/', auth, async (req, res) => {
  try {
    const { tabletName, dosage, timing } = req.body;

    if (!tabletName || !dosage || !timing) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const reminder = new Reminder({
      user: req.userId,
      tabletName,
      dosage,
      timing
    });

    await reminder.save();
    res.status(201).json(reminder);
  } catch (error) {
    console.error('Error creating reminder:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update a reminder
router.put('/:id', auth, async (req, res) => {
  try {
    const { tabletName, dosage, timing, isActive } = req.body;
    
    const reminder = await Reminder.findOne({ _id: req.params.id, user: req.userId });
    
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    if (tabletName) reminder.tabletName = tabletName;
    if (dosage) reminder.dosage = dosage;
    if (timing) reminder.timing = timing;
    if (typeof isActive !== 'undefined') reminder.isActive = isActive;

    await reminder.save();
    res.json(reminder);
  } catch (error) {
    console.error('Error updating reminder:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete a reminder
router.delete('/:id', auth, async (req, res) => {
  try {
    const reminder = await Reminder.findOneAndDelete({ _id: req.params.id, user: req.userId });
    
    if (!reminder) {
      return res.status(404).json({ message: 'Reminder not found' });
    }

    res.json({ message: 'Reminder deleted successfully' });
  } catch (error) {
    console.error('Error deleting reminder:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
