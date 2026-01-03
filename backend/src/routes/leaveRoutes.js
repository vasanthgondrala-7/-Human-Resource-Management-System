const express = require('express')
const router = express.Router()

const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/leaveController')

// Employee leave actions
router.post('/apply', auth, controller.applyLeave)
router.get('/me', auth, controller.myLeaves)

module.exports = router
