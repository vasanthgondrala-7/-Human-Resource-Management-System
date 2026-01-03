import { useState } from 'react'
import { login } from '../services/authService'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async () => {
  try {
    const res = await login({ email, password })
    localStorage.setItem('token', res.data.token)
    window.location.href = '/dashboard'
  } catch (err) {
    alert('Login failed')
  }
}


  return (
    <div style={{ maxWidth: 300, margin: '50px auto' }}>
      <h3>Login</h3>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
        style={{ width: '100%', marginBottom: 10 }}
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  )
}
