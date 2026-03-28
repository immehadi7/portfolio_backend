require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors()); 
app.use(express.json()); 

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully!'))
  .catch((err) => console.log('❌ MongoDB connection error:', err));

// --- NEW CODE: Connect our Routes ---
const contactRoutes = require('./routes/contactRoutes');
app.use('/api/contact', contactRoutes); 
// ------------------------------------

app.get('/', (req, res) => {
  res.send('Portfolio Backend is running perfectly!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port: ${PORT}`);
});