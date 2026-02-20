export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    buy: 'bg-green-100 text-green-800',
    pass: 'bg-red-100 text-red-800',
    maybe: 'bg-yellow-100 text-yellow-800',
    gold: 'bg-yellow-100 text-wshq-navy',
    navy: 'bg-wshq-navy text-wshq-white',
    success: 'bg-green-500 text-white',
    warning: 'bg-yellow-500 text-white',
    error: 'bg-red-500 text-white',
  }

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
