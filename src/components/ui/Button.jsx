export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  onClick = null,
  type = 'button',
  ...props
}) {
  const baseStyles = 'font-semibold rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-wshq-gold text-wshq-navy hover:bg-opacity-90 focus:ring-wshq-gold',
    secondary: 'bg-wshq-navy text-wshq-white hover:bg-opacity-90 focus:ring-wshq-navy',
    outline: 'border-2 border-wshq-navy text-wshq-navy hover:bg-wshq-navy hover:text-wshq-white focus:ring-wshq-navy',
    danger: 'bg-red-500 text-wshq-white hover:bg-red-600 focus:ring-red-500',
    ghost: 'text-wshq-navy hover:bg-wshq-light focus:ring-wshq-navy',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
    xl: 'px-8 py-4 text-xl',
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
