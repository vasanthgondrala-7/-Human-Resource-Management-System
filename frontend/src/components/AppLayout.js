import Navbar from './Navbar'
import { Box } from '@mui/material'

export default function AppLayout({ children }) {
  return (
    <>
      <Navbar />
      <Box sx={{ padding: 4 }}>
        {children}
      </Box>
    </>
  )
}
