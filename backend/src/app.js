require('dotenv').config()
const express = require('express')
const cors = require('cors')

// Route imports
const profileRoutes = require('./routes/profileRoutes')
const authRoutes = require('./routes/authRoutes')
const attendanceRoutes = require('./routes/attendanceRoutes')
const leaveRoutes = require('./routes/leaveRoutes')
const payrollRoutes = require('./routes/payrollRoutes')
const adminEmployeeRoutes = require('./routes/adminEmployeeRoutes')



const app = express()

// Global middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Dayflow HRMS API running' })
})

// Routes
app.use('/auth', authRoutes)
app.use('/profile', profileRoutes)
app.use('/attendance', attendanceRoutes)
app.use('/leave', leaveRoutes)
app.use('/payroll', payrollRoutes)
app.use('/admin', adminEmployeeRoutes)

// Centralized error handler
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err)
  res.status(500).json({ message: 'Internal server error' })
})

// Server start
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`)
})
