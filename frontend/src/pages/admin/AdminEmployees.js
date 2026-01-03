import { useEffect, useState } from 'react'
import AppLayout from '../../components/AppLayout'
import { getAllEmployees } from '../../services/adminEmployeeService'
import {
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material'

export default function AdminEmployees() {
  const [employees, setEmployees] = useState([])

  useEffect(() => {
    load()
  }, [])

  const load = async () => {
    try {
      const res = await getAllEmployees()
      setEmployees(res.data)
    } catch (err) {
      alert('Failed to load employees')
    }
  }

  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Employees
      </Typography>

      <Paper sx={{ mt: 3 }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell><b>Emp ID</b></TableCell>
              <TableCell><b>Email</b></TableCell>
              <TableCell><b>Role</b></TableCell>
              <TableCell><b>Phone</b></TableCell>
              <TableCell><b>Address</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {employees.map(emp => (
              <TableRow key={emp.employee_id}>
                <TableCell>{emp.emp_code}</TableCell>
                <TableCell>{emp.email}</TableCell>
                <TableCell>{emp.role}</TableCell>
                <TableCell>{emp.phone || '-'}</TableCell>
                <TableCell>{emp.address || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </AppLayout>
  )
}
