const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../db')

/**
 * REGISTER
 * - Creates user
 * - Auto-creates employee profile (CRITICAL for HRMS)
 */
exports.register = async (req, res) => {
  try {
    const { employee_id, email, password, role } = req.body

    // Basic validation
    if (!employee_id || !email || !password || !role) {
      return res.status(400).json({ message: 'All fields are required' })
    }

    if (!email.includes('@')) {
      return res.status(400).json({ message: 'Invalid email' })
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' })
    }

    // Check duplicate email
    const existing = await db.query(
      'SELECT id FROM users WHERE email = ?',
      [email]
    )

    if (existing.rows.length) {
      return res.status(400).json({ message: 'Email already registered' })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // 1️⃣ Create user
    const userResult = await db.query(
      'INSERT INTO users (employee_id, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [employee_id, email, hashedPassword, role]
    )

    const userId = userResult.insertId

    // 2️⃣ AUTO-CREATE employee profile (MANDATORY FIX)
    await db.query(
      'INSERT INTO employees (user_id) VALUES (?)',
      [userId]
    )

    res.json({ message: 'User registered successfully' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Registration failed' })
  }
}

/**
 * LOGIN
 * - Validates credentials
 * - Returns JWT + role (used by frontend dashboard routing)
 */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password required' })
    }

    const result = await db.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    )

    if (!result.rows.length) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    const user = result.rows[0]

    const isValid = await bcrypt.compare(password, user.password_hash)
    if (!isValid) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    )

    res.json({
      token,
      role: user.role
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Login failed' })
  }
}
