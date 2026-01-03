const express = require('express')
const router = express.Router()
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/attendanceController')

router.post('/check-in', auth, controller.checkIn)
router.get('/my', auth, controller.getMyAttendance)

module.exports = router
