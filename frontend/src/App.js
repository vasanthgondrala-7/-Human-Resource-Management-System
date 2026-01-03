import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/Dashboard'
import Attendance from './pages/attendance/Attendance'
import Leave from './pages/Leave'
import Payroll from './pages/Payroll'
import Profile from './pages/profile/Profile'


// ADMIN PAGES (placeholders or real)
import AdminAttendance from './pages/admin/AdminAttendance'
import AdminEmployees from './pages/admin/AdminEmployees'
import AdminPayroll from './pages/admin/AdminPayroll'
import AdminLeaveApproval from './pages/leave/AdminLeaveApproval'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Employee */}
        <Route path="/profile" element={<Profile />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/leave" element={<Leave />} />
        <Route path="/payroll" element={<Payroll />} />

        {/* Admin */}
        <Route path="/employees" element={<AdminEmployees />} />
        <Route path="/admin/attendance" element={<AdminAttendance />} />
        <Route path="/leave-approvals" element={<AdminLeaveApproval />} />
        <Route path="/admin/payroll" element={<AdminPayroll />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
