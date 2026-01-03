import { useState } from 'react'
import { applyLeave } from '../services/leaveService'
import AppLayout from '../components/AppLayout'
import {
  Typography,
  Paper,
  TextField,
  Button,
  MenuItem,
  Box
} from '@mui/material'

export default function Leave() {
  const [type, setType] = useState('PAID')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')

  const handleSubmit = async () => {
    if (!startDate || !endDate || !reason) {
      alert('All fields are required')
      return
    }

    try {
      await applyLeave({
        type,
        start_date: startDate,
        end_date: endDate,
        reason
      })
      alert('Leave request submitted')
      setStartDate('')
      setEndDate('')
      setReason('')
    } catch (err) {
      alert(err.response?.data?.message || 'Leave request failed')
    }
  }

  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        Leave & Time-Off Management
      </Typography>

      <Typography color="text.secondary" mb={3}>
        Apply for paid, sick, or casual leave and track approval status.
      </Typography>

      <Paper sx={{ maxWidth: 500, padding: 4 }}>
        <Box mb={2}>
          <TextField
            select
            label="Leave Type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            fullWidth
          >
            <MenuItem value="PAID">Paid Leave</MenuItem>
            <MenuItem value="SICK">Sick Leave</MenuItem>
            <MenuItem value="CASUAL">Casual Leave</MenuItem>
          </TextField>
        </Box>

        <Box mb={2}>
          <TextField
            type="date"
            label="Start Date"
            InputLabelProps={{ shrink: true }}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            fullWidth
          />
        </Box>

        <Box mb={2}>
          <TextField
            type="date"
            label="End Date"
            InputLabelProps={{ shrink: true }}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            fullWidth
          />
        </Box>

        <Box mb={3}>
          <TextField
            label="Reason"
            multiline
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            fullWidth
          />
        </Box>

        <Button variant="contained" fullWidth onClick={handleSubmit}>
          Submit Leave Request
        </Button>
      </Paper>
    </AppLayout>
  )
}
