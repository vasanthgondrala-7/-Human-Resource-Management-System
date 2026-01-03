const db = require('../db')

// helper: get employee id from user id
async function getEmployeeId(userId) {
  const result = await db.query(
    'SELECT id FROM employees WHERE user_id = ?',
    [userId]
  )
  return result.rows.length ? result.rows[0].id : null
}

// APPLY LEAVE
exports.applyLeave = async (req, res) => {
  try {
    const userId = req.user.id
    const employeeId = await getEmployeeId(userId)

    if (!employeeId) {
      return res.status(400).json({ message: 'Employee profile not found' })
    }

    const { type, start_date, end_date, reason } = req.body

    // 🔒 validation (VERY IMPORTANT)
    if (!type || !start_date || !end_date || !reason) {
      return res.status(400).json({
        message: 'All fields are required (type, start_date, end_date, reason)'
      })
    }

    await db.query(
      'INSERT INTO leaves (employee_id, type, start_date, end_date, reason) VALUES (?, ?, ?, ?, ?)',
      [employeeId, type, start_date, end_date, reason]
    )

    res.json({ message: 'Leave request submitted' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Leave request failed' })
  }
}

// VIEW MY LEAVES
exports.myLeaves = async (req, res) => {
  try {
    const userId = req.user.id
    const employeeId = await getEmployeeId(userId)

    if (!employeeId) {
      return res.status(400).json({ message: 'Employee profile not found' })
    }

    const result = await db.query(
      'SELECT * FROM leaves WHERE employee_id = ? ORDER BY start_date DESC',
      [employeeId]
    )

    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch leaves' })
  }
}
