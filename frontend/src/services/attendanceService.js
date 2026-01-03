import api from './api'

export const checkIn = () => {
  return api.post('/attendance/check-in')
}

export const getMyAttendance = () => {
  return api.get('/attendance/my')
}
