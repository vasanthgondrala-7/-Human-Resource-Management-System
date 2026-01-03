import EmployeeDashboard from './dashboard/EmployeeDashboard'
import AdminDashboard from './dashboard/AdminDashboard'

export default function Dashboard() {
  const role = localStorage.getItem('role')

  if (role === 'ADMIN') {
    return <AdminDashboard />
  }

  return <EmployeeDashboard />
}
