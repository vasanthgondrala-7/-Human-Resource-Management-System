const express = require('express')
const router = express.Router()
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/payrollController')

// Employee payroll
router.get('/me', auth, controller.getMyPayroll)

module.exports = router
