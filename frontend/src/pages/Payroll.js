import { useEffect, useState } from 'react'
import AppLayout from '../components/AppLayout'
import { getMyPayroll } from '../services/payrollService'
import {
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material'

export default function Payroll() {
  const [records, setRecords] = useState([])

  const loadPayroll = async () => {
    try {
      const res = await getMyPayroll()
      setRecords(res.data)
    } catch (err) {
      console.error(err)
    }
  }

  useEffect(() => {
    if (!localStorage.getItem('token')) return
    loadPayroll()
  }, [])

  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Payroll
      </Typography>

      <Typography color="text.secondary" gutterBottom>
        View your monthly salary details.
      </Typography>

      <Paper sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Month</b></TableCell>
              <TableCell><b>Basic Salary</b></TableCell>
              <TableCell><b>Deductions</b></TableCell>
              <TableCell><b>Net Pay</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {records.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No payroll records found
                </TableCell>
              </TableRow>
            ) : (
              records.map((row, index) => (
                <TableRow key={index}>
                  <TableCell>{row.month}</TableCell>
                  <TableCell>₹{row.basic_salary}</TableCell>
                  <TableCell>₹{row.deductions}</TableCell>
                  <TableCell><b>₹{row.net_pay}</b></TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Paper>
    </AppLayout>
  )
}
