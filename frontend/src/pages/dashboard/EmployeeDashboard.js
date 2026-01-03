import AppLayout from '../../components/AppLayout'
import StatCard from '../../components/StatCard'
import { Grid, Typography } from '@mui/material'

export default function EmployeeDashboard() {
  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Employee Dashboard
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Manage your profile, attendance, leave requests and salary details.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <StatCard
            title="Profile"
            value="View / Edit"
            onClick={() => window.location.href = '/profile'}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard
            title="Attendance"
            value="Daily / Weekly"
            onClick={() => window.location.href = '/attendance'}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard
            title="Leave Requests"
            value="Apply / Track"
            onClick={() => window.location.href = '/leave'}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard
            title="Payroll"
            value="View Salary"
            onClick={() => window.location.href = '/payroll'}
          />
        </Grid>
      </Grid>
    </AppLayout>
  )
}
