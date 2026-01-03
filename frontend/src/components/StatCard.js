import { Card, CardContent, Typography } from '@mui/material'

export default function StatCard({ title, value, onClick }) {
  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        transition: '0.3s',
        '&:hover': { transform: 'scale(1.03)' }
      }}
    >
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="h4">{value}</Typography>
      </CardContent>
    </Card>
  )
}
