import clsx from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// tailwind-merge resolves conflicts so the last class wins:
// cn('bg-white px-4', 'bg-forest-900') -> 'px-4 bg-forest-900'.
// That lets every component accept a className that overrides its defaults.
// It is told about our custom shadow names so it treats them as shadow
// sizes rather than shadow colours.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      shadow: ['soft', 'lift', 'glow'],
    },
  },
})

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
