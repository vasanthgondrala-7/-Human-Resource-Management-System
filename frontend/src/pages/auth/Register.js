import { useState } from 'react'
import { register } from '../../services/authService'
import {
  Card,
  TextField,
  Button,
  Typography,
  MenuItem
} from '@mui/material'

export default function Register() {
  const [employeeId, setEmployeeId] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('EMPLOYEE')

  const handleRegister = async () => {
    if (!employeeId || !email || !password) {
      alert('All fields are required')
      return
    }

    try {
      await register({
        employee_id: employeeId,
        email,
        password,
        role
      })
      alert('Registration successful')
      window.location.href = '/'
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <Card sx={{ width: 400, margin: '80px auto', padding: 4 }}>
      <Typography variant="h5" mb={2}>Sign Up</Typography>

      <TextField
        label="Employee ID"
        fullWidth
        margin="normal"
        onChange={(e) => setEmployeeId(e.target.value)}
      />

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

      <TextField
        select
        label="Role"
        fullWidth
        margin="normal"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <MenuItem value="EMPLOYEE">Employee</MenuItem>
        <MenuItem value="ADMIN">Admin / HR</MenuItem>
      </TextField>

      <Button
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
        onClick={handleRegister}
      >
        Register
      </Button>

      <Typography mt={2} fontSize={14}>
        Already have an account? <a href="/">Login</a>
      </Typography>
    </Card>
  )
}
