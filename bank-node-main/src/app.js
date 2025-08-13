const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI;  // Make sure this matches your .env variable

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => console.error('MongoDB connection error:', err));
