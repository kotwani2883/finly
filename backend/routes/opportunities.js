
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.json([
        { id: 1, title: 'Local SME Grant', type: 'grant', amount: 100000 },
        { id: 2, title: 'Startup India Loan', type: 'loan', amount: 500000 }
    ]);
});

module.exports = router;
