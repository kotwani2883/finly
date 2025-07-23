
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ month: 'August', revenue: 12000, expense: 7000 });
});

module.exports = router;
