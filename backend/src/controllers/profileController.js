const db = require('../db')

// GET logged-in employee profile
exports.getMyProfile = async (req, res) => {
  try {
    const userId = req.user.id

    const result = await db.query(
      `SELECT 
        u.employee_id,
        u.email,
        e.phone,
        e.address
       FROM users u
       JOIN employees e ON e.user_id = u.id
       WHERE u.id = ?`,
      [userId]
    )

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Profile not found' })
    }

    res.json(result.rows[0])
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Failed to fetch profile' })
  }
}

// UPDATE profile (limited fields)
exports.updateMyProfile = async (req, res) => {
  try {
    const userId = req.user.id
    const { phone, address } = req.body

    await db.query(
      'UPDATE employees SET phone=?, address=? WHERE user_id=?',
      [phone, address, userId]
    )

    res.json({ message: 'Profile updated' })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: 'Profile update failed' })
  }
}
