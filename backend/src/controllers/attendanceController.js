const db = require('../db')

// CHECK-IN
exports.checkIn = async (req, res) => {
  try {
    const userId = req.user.id

    // 1️⃣ Resolve employee_id from users → employees
    const empResult = await db.query(
      'SELECT id FROM employees WHERE user_id = ?',
      [userId]
    )

    if (!empResult.rows.length) {
      return res.status(400).json({ message: 'Employee profile not found' })
    }

    const employeeId = empResult.rows[0].id

    // 2️⃣ Check if already checked in today
    const today = new Date().toISOString().slice(0, 10)

    const existing = await db.query(
      'SELECT id FROM attendance WHERE employee_id = ? AND date = ?',
      [employeeId, today]
    )

    if (existing.rows.length) {
      return res.status(400).json({ message: 'Already checked in' })
    }

    // 3️⃣ Insert attendance
    await db.query(
      'INSERT INTO attendance (employee_id, date, check_in, status) VALUES (?, ?, NOW(), ?)',
      [employeeId, today, 'PRESENT']
    )

    res.json({ message: 'Check-in successful' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Check-in failed' })
  }
}

// GET MY ATTENDANCE
exports.getMyAttendance = async (req, res) => {
  try {
    const userId = req.user.id

    const empResult = await db.query(
      'SELECT id FROM employees WHERE user_id = ?',
      [userId]
    )

    if (!empResult.rows.length) {
      return res.status(400).json({ message: 'Employee profile not found' })
    }

    const employeeId = empResult.rows[0].id

    const records = await db.query(
      'SELECT date, status FROM attendance WHERE employee_id = ? ORDER BY date DESC',
      [employeeId]
    )

    res.json(records.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch attendance' })
  }
}
