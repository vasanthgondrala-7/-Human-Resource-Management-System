import AppLayout from '../../components/AppLayout'
import { Typography } from '@mui/material'

export default function AdminPayroll() {
  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Payroll Management
      </Typography>

      <Typography color="text.secondary">
        View and manage payroll details for employees.
      </Typography>
    </AppLayout>
  )
}
