import { useEffect, useState } from 'react'
import { getMyLeaves } from '../services/leaveService'

export default function MyLeaves() {
  const [leaves, setLeaves] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        const res = await getMyLeaves()
        setLeaves(res.data)
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to load leaves')
      } finally {
        setLoading(false)
      }
    }
    fetchLeaves()
  }, [])

  if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>

  return (
    <div style={{ maxWidth: 700, margin: '50px auto' }}>
      <h2>My Leave Requests</h2>

      {leaves.length === 0 ? (
        <p>No leave requests found.</p>
      ) : (
        <table width="100%" border="1" cellPadding="8">
          <thead>
            <tr>
              <th>Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.map((leave) => (
              <tr key={leave.id}>
                <td>{leave.type}</td>
                <td>{leave.start_date}</td>
                <td>{leave.end_date}</td>
                <td>{leave.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
