import api from './api'

export const applyLeave = (data) => api.post('/leave/apply', data)
export const getMyLeaves = () => api.get('/leave/me')
