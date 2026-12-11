import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { cn } from '../../utils/cn'

const variants = {
  primary: 'bg-forest-900 text-cream-50 hover:bg-forest-700 shadow-soft',
  lime: 'bg-lime-300 text-forest-900 hover:bg-lime-400 shadow-glow',
  outline: 'border border-forest-900/15 bg-white/60 text-forest-900 hover:border-forest-900 hover:bg-white backdrop-blur',
  ghost: 'text-forest-900 hover:bg-forest-900/5',
  light: 'bg-cream-50 text-forest-900 hover:bg-white',
  danger: 'bg-tomato-500 text-white hover:brightness-110',
}

const sizes = {
  sm: 'h-9 px-4 text-sm gap-1.5',
  md: 'h-11 px-6 text-sm gap-2',
  lg: 'h-14 px-8 text-base gap-2.5',
}

const MotionLink = motion.create(Link)

/**
 * One button for the whole site.
 * - Pass `to` and it renders a router <Link> (navigation).
 * - Otherwise it renders a <button> (an action).
 * Framer Motion's whileTap gives every button the same tactile press.
 */
export default function Button({
  to,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon: Icon,
  iconRight: IconRight,
  className,
  children,
  disabled,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center rounded-full font-semibold whitespace-nowrap',
    'transition-colors duration-300 disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className
  )

  const content = (
    <>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : Icon && <Icon className="h-4 w-4" />}
      {children}
      {IconRight && (
        <IconRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  )

  // Press feedback only: a hover lift would move the button out from under
  // a pointer resting on its edge and make it flicker.
  const motionProps = { whileTap: { scale: 0.96 } }

  if (to) {
    return (
      <MotionLink to={to} className={cn('group', classes)} {...motionProps} {...props}>
        {content}
      </MotionLink>
    )
  }

  return (
    <motion.button
      type={props.type ?? 'button'}
      disabled={disabled || loading}
      className={cn('group', classes)}
      {...motionProps}
      {...props}
    >
      {content}
    </motion.button>
  )
}
