
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json([{ id: 1, type: 'income', amount: 5000 }, { id: 2, type: 'expense', amount: 1200 }]);
});

router.post('/', (req, res) => {
    const newTransaction = req.body;
    res.status(201).json(newTransaction);
});

module.exports = router;
