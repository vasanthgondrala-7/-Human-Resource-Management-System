import AppLayout from '../../components/AppLayout'
import { Typography } from '@mui/material'

export default function AdminAttendance() {
  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Attendance Records
      </Typography>

      <Typography color="text.secondary">
        View and manage attendance records for all employees.
      </Typography>
    </AppLayout>
  )
}
