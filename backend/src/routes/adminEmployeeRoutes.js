const router = require('express').Router()
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/adminEmployeeController')

router.get('/employees', auth, controller.getAllEmployees)

module.exports = router
