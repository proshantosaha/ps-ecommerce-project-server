const express = require('express');
const { getEmailStatsUser, getAdminStats} = require('./stats.controller');
const router = express.Router();

// user stats
router.get("/user-stats/:email",getEmailStatsUser)

// admin stats
router.get('/admin-stats', getAdminStats);


module.exports = router;