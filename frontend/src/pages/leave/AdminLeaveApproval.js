import AppLayout from '../../components/AppLayout'
import { Typography } from '@mui/material'

export default function AdminLeaveApproval() {
  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Leave Approvals
      </Typography>

      <Typography color="text.secondary">
        Review and approve employee leave requests.
      </Typography>
    </AppLayout>
  )
}
