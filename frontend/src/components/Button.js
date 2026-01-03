export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '10px 16px',
        margin: '8px 0',
        background: '#2563eb',
        color: '#fff',
        border: 'none',
        borderRadius: 4,
        cursor: 'pointer'
      }}
    >
      {children}
    </button>
  )
}
