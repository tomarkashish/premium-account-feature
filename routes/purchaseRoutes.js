const express = require('express');
const router = express.Router();
const purchaseController = require('../controllers/purchaseController');
const auth = require('../middleware/auth');

router.get('/premium', auth.authenticate, purchaseController.updatePremium);
router.get('/leaderboard', auth.authenticate, purchaseController.getLeaderboard);

module.exports = router;