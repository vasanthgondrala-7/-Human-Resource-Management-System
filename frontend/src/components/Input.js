export default function Input({ placeholder, type = 'text', onChange }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      onChange={onChange}
      style={{
        padding: 10,
        margin: '8px 0',
        width: '100%',
        borderRadius: 4,
        border: '1px solid #ccc'
      }}
    />
  )
}

