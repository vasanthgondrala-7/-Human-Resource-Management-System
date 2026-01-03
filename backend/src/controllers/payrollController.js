const db = require('../db')

// GET MY PAYROLL (Employee)
exports.getMyPayroll = async (req, res) => {
  try {
    const userId = req.user.id

    // resolve employee_id
    const empResult = await db.query(
      'SELECT id FROM employees WHERE user_id = ?',
      [userId]
    )

    if (!empResult.rows.length) {
      return res.status(400).json({ message: 'Employee profile not found' })
    }

    const employeeId = empResult.rows[0].id

    // fetch payroll
    const payroll = await db.query(
      'SELECT month, basic_salary, deductions, net_pay FROM payroll WHERE employee_id = ? ORDER BY id DESC',
      [employeeId]
    )

    res.json(payroll.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch payroll' })
  }
}
