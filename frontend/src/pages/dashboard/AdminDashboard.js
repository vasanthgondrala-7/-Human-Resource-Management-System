import { Grid, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import AppLayout from '../../components/AppLayout'
import StatCard from '../../components/StatCard'

export default function AdminDashboard() {
  const navigate = useNavigate()

  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        HR / Admin Dashboard
      </Typography>

      <Typography color="text.secondary" mb={4}>
        Manage employees, attendance, leave approvals and payroll.
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <StatCard
            title="Employees"
            value="Manage"
            onClick={() => navigate('/employees')}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard
            title="Attendance"
            value="View Records"
            onClick={() => navigate('/admin/attendance')}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard
            title="Leave Approvals"
            value="Pending"
            onClick={() => navigate('/leave-approvals')}
          />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard
            title="Payroll"
            value="Salary Control"
            onClick={() => navigate('/admin/payroll')}
          />
        </Grid>
      </Grid>
    </AppLayout>
  )
}
