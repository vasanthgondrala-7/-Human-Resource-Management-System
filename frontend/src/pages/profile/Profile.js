import { useEffect, useState } from 'react'
import AppLayout from '../../components/AppLayout'
import {
  Typography,
  TextField,
  Button,
  Paper,
  Grid,
} from '@mui/material'
import axios from 'axios'

const API = 'http://localhost:5000'

export default function Profile() {
  const [profile, setProfile] = useState(null)
  const [edit, setEdit] = useState(false)

  const loadProfile = async () => {
    const res = await axios.get(`${API}/profile/me`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
    setProfile(res.data)
  }

  const saveProfile = async () => {
    await axios.put(`${API}/profile/me`, profile, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })
    setEdit(false)
    alert('Profile updated')
  }

  useEffect(() => {
    loadProfile()
  }, [])

  if (!profile) return null

  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>
        My Profile
      </Typography>

      <Paper sx={{ p: 3, mt: 2 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Employee ID"
              value={profile.employee_id}
              fullWidth
              disabled
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Email"
              value={profile.email}
              fullWidth
              disabled
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Phone"
              value={profile.phone || ''}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
              disabled={!edit}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField
              label="Address"
              value={profile.address || ''}
              onChange={(e) =>
                setProfile({ ...profile, address: e.target.value })
              }
              disabled={!edit}
              fullWidth
            />
          </Grid>
        </Grid>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={edit ? saveProfile : () => setEdit(true)}
        >
          {edit ? 'Save Profile' : 'Edit Profile'}
        </Button>
      </Paper>
    </AppLayout>
  )
}
