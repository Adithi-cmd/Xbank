const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();  // Load .env variables

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Get MongoDB connection string from environment variables
const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) {
  console.error('Error: MONGODB_URI not defined in .env file');
  process.exit(1);  // Exit if no Mongo URI provided
}

// Connect to MongoDB using Mongoose
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected successfully'))
.catch((err) => {
  console.error('MongoDB connection error:', err);
  process.exit(1);
});

// Basic test route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// TODO: Add your routes here, e.g.,
// const userRoutes = require('./routes/userRoutes');
// app.use('/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
