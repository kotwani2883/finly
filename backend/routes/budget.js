
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json([{ category: 'Marketing', budget: 5000, spent: 2000 }]);
});

router.post('/', (req, res) => {
    const budget = req.body;
    res.status(201).json(budget);
});

module.exports = router;
