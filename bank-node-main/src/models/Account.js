const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
    accountNumber: String,
    balance: Number
});

module.exports = mongoose.model('Account', accountSchema);
