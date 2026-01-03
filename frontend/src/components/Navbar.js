import { AppBar, Toolbar, Typography, Button } from '@mui/material'

export default function Navbar() {
  const logout = () => {
    localStorage.clear()
    window.location.href = '/'
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Dayflow HRMS
        </Typography>
        <Button color="inherit" onClick={logout}>Logout</Button>
      </Toolbar>
    </AppBar>
  )
}

