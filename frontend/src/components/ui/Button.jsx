import { Link } from 'react-router'

const VARIANTS = {
  primary: 'bg-black text-white hover:bg-black/90',
  secondary: 'bg-transparent text-black ring-1 ring-black/25 hover:ring-black',
  inverse: 'bg-white text-black hover:bg-white/90',
}
const SIZES = {
  sm: 'px-3 py-1 text-sm',
  md: 'px-4 py-1.5',
  lg: 'px-6 py-2.5 text-lg',
}

export function buttonClasses({ variant = 'primary', size = 'md', className = '' } = {}) {
  return `inline-flex items-center gap-2 rounded-md transition-colors ${VARIANTS[variant]} ${SIZES[size]} ${className}`
}

export function ButtonLink({ to, variant, size, className, children, ...props }) {
  return (
    <Link to={to} className={buttonClasses({ variant, size, className })} {...props}>
      {children}
    </Link>
  )
}

export default function Button({ variant, size, className, type = 'button', children, ...props }) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      {children}
    </button>
  )
}
