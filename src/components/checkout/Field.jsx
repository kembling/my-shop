import { useId } from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '../../utils/cn'

/**
 * Labelled input with hint and error text wired up for screen readers
 * (aria-invalid + aria-describedby). `as="textarea"` and `as="select"` work too.
 */
export default function Field({ label, error, hint, optional, as = 'input', className, inputClassName, children, right, ...props }) {
  const id = useId()
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  const Tag = as
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold text-ink-700">
        {label}
        {optional && <span className="text-xs font-normal text-ink-400">Optional</span>}
      </label>
      <div className="relative">
        <Tag
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            'input',
            as === 'textarea' && 'h-auto resize-none py-3',
            as === 'select' && 'appearance-none pr-10',
            right && 'pr-16',
            error && 'border-tomato-500 focus:border-tomato-500 focus:ring-tomato-500/10',
            inputClassName
          )}
          {...props}
        >
          {children}
        </Tag>
        {right && <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center">{right}</div>}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1 text-xs font-medium text-tomato-500">
          <AlertCircle className="h-3.5 w-3.5" /> {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-ink-400">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
