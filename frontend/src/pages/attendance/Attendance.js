import { useEffect, useState } from 'react'
import AppLayout from '../../components/AppLayout'
import {
  Button,
  Typography,
  Paper,
  Table,
  TableRow,
  TableCell
} from '@mui/material'
import { checkIn, getMyAttendance } from '../../services/attendanceService'

export default function Attendance() {
  const [records, setRecords] = useState([])

  const load = async () => {
    try {
      const res = await getMyAttendance()
      setRecords(res.data)
    } catch (err) {
      console.error('Attendance load error:', err.response)
      alert(err.response?.data?.message || 'Failed to load attendance')
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleCheckIn = async () => {
    try {
      await checkIn()
      alert('Check-in successful')
      load() // refresh table
    } catch (err) {
      console.error('Check-in error:', err.response)
      alert(err.response?.data?.message || 'Check-in failed')
    }
  }

  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Attendance
      </Typography>

      <Button
        variant="contained"
        onClick={handleCheckIn}
        sx={{ mb: 3 }}
      >
        Check In
      </Button>

      <Paper>
        <Table>
          {records.map(r => (
            <TableRow key={r.date}>
              <TableCell>{r.date}</TableCell>
              <TableCell>{r.status}</TableCell>
            </TableRow>
          ))}
        </Table>
      </Paper>
    </AppLayout>
  )
}
