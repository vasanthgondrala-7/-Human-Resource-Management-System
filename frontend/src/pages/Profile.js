import { useEffect, useState } from 'react'
import AppLayout from '../components/AppLayout'
import { Paper, Typography, TextField, Button, Box } from '@mui/material'
import api from '../services/api'

export default function Profile() {
  const [profile, setProfile] = useState({})
  const [edit, setEdit] = useState(false)

  useEffect(() => {
    api.get('/profile/me').then(res => setProfile(res.data))
  }, [])

  const save = async () => {
    await api.put('/profile/me', profile)
    alert('Profile updated')
    setEdit(false)
  }

  return (
    <AppLayout>
      <Typography variant="h4" gutterBottom>My Profile</Typography>

      <Paper sx={{ maxWidth: 600, p: 4 }}>
        <Box mb={2}>
          <TextField
            label="Email"
            value={profile.email || ''}
            disabled
            fullWidth
          />
        </Box>

        <Box mb={2}>
          <TextField
            label="Phone"
            value={profile.phone || ''}
            disabled={!edit}
            onChange={e => setProfile({ ...profile, phone: e.target.value })}
            fullWidth
          />
        </Box>

        <Box mb={2}>
          <TextField
            label="Address"
            value={profile.address || ''}
            disabled={!edit}
            onChange={e => setProfile({ ...profile, address: e.target.value })}
            fullWidth
          />
        </Box>

        {!edit ? (
          <Button variant="outlined" onClick={() => setEdit(true)}>Edit</Button>
        ) : (
          <Button variant="contained" onClick={save}>Save</Button>
        )}
      </Paper>
    </AppLayout>
  )
}
