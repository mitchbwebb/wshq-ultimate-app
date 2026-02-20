export default function Card({ children, className = '', hover = false, onClick = null }) {
  const baseStyles = 'bg-wshq-white rounded-lg shadow-wshq p-6'
  const hoverStyles = hover ? 'hover:shadow-wshq-lg cursor-pointer transition-shadow' : ''

  return (
    <div className={`${baseStyles} ${hoverStyles} ${className}`} onClick={onClick} role={onClick ? 'button' : undefined}>
      {children}
    </div>
  )
}
