import axios from 'axios'

const API = 'http://localhost:5000'

// GET logged-in employee payroll
export const getMyPayroll = () => {
  return axios.get(`${API}/payroll/me`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  })
}
