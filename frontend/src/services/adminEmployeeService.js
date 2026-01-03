import axios from 'axios'

const API = 'http://localhost:5000'

export const getAllEmployees = () => {
  return axios.get(`${API}/admin/employees`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  })
}
