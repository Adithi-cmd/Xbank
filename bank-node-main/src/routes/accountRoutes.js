const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Account routes working!');
});

module.exports = router;
