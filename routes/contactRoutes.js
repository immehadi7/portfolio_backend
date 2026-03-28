const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact'); 

// POST Route: Receive data from React and save it to MongoDB
router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const newMessage = new Contact({ name, email, subject, message });
    await newMessage.save();
    res.status(201).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error. Could not send message.' });
  }
});

// --- NEW GET ROUTE: View all messages in the database ---
router.get('/', async (req, res) => {
  try {
    const messages = await Contact.find().sort({ createdAt: -1 }); // Gets all messages, newest first
    res.status(200).json(messages);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error. Could not fetch messages.' });
  }
});
// --------------------------------------------------------

module.exports = router;