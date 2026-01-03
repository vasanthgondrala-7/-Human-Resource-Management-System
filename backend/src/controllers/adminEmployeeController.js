const db = require('../db')

exports.getAllEmployees = async (req, res) => {
  try {
    if (req.user.role !== 'ADMIN') {
      return res.status(403).json({ message: 'Access denied' })
    }

    const result = await db.query(`
      SELECT
        e.id AS employee_id,
        u.employee_id AS emp_code,
        u.email,
        u.role,
        e.phone,
        e.address
      FROM employees e
      JOIN users u ON u.id = e.user_id
      ORDER BY e.id
    `)

    res.json(result.rows)
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch employees' })
  }
}
