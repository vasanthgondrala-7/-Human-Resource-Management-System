import { useState } from 'react'
import { login } from '../../services/authService'
import { Card, TextField, Button, Typography } from '@mui/material'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
    if (!email || !password) {
      alert('All fields are required')
      return
    }

    try {
      const res = await login({ email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('role', res.data.role)
      window.location.href = '/dashboard'
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <Card sx={{ width: 400, margin: '100px auto', padding: 4 }}>
      <Typography variant="h5" mb={2}>Sign In</Typography>

      <TextField
        label="Email"
        fullWidth
        margin="normal"
        onChange={(e) => setEmail(e.target.value)}
      />

      <TextField
        label="Password"
        type="password"
        fullWidth
        margin="normal"
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleLogin}
      >
        Login
      </Button>

      <Typography mt={2} fontSize={14}>
        Don’t have an account? <a href="/register">Register</a>
      </Typography>
    </Card>
  )
}
