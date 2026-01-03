const express = require('express')
const router = express.Router()
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/profileController')

router.get('/me', auth, controller.getMyProfile)
router.put('/me', auth, controller.updateMyProfile)

module.exports = router
