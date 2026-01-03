const db = require('../db')

exports.calculatePayroll = async (employeeId, month) => {
  const result = await db.query(
    'SELECT salary FROM employees WHERE id=$1',
    [employeeId]
  )

  if (!result.rows.length) return null

  const basic = result.rows[0].salary
  const deductions = 0
  const net = basic - deductions

  return {
    employee_id: employeeId,
    month,
    basic_salary: basic,
    deductions,
    net_pay: net
  }
}
