import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import { Expand, X, ZoomIn } from 'lucide-react'
import Badge from '../common/Badge'
import { isPhoto } from '../../data/products'
import { discountPercent } from '../../utils/formatCurrency'
import { tagLabels } from '../../utils/product'
import { useEscapeKey } from '../../hooks/useEscapeKey'
import { useLockBodyScroll } from '../../hooks/useLockBodyScroll'
import { cn } from '../../utils/cn'

/**
 * Product image with a hover magnifier (desktop) and a full-screen view.
 * The magnifier sets `transform-origin` to the cursor position, so scaling
 * the image zooms into the exact spot the shopper is looking at.
 */
export default function ProductGallery({ product, tint }) {
  const [zoom, setZoom] = useState(null) // { x, y } in % while hovering
  const [full, setFull] = useState(false)
  const photo = isPhoto(product)
  const off = discountPercent(product.price, product.originalPrice)

  useEscapeKey(full, () => setFull(false))
  useLockBodyScroll(full)

  function onMove(e) {
    const r = e.currentTarget.getBoundingClientRect()
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  const image = (
    <img
      src={product.image}
      alt={product.name}
      className={cn('h-full w-full', photo ? 'object-cover' : 'object-contain p-10 mix-blend-multiply sm:p-16')}
    />
  )

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grain relative aspect-square overflow-hidden rounded-[2rem]"
        style={{ background: tint }}
        data-fly-root
      >
        <button
          type="button"
          onClick={() => setFull(true)}
          onPointerMove={(e) => e.pointerType === 'mouse' && onMove(e)}
          onPointerLeave={() => setZoom(null)}
          aria-label={`View ${product.name} full screen`}
          className="block h-full w-full cursor-zoom-in"
        >
          <div
            className="h-full w-full transition-transform duration-200 ease-out"
            style={zoom ? { transform: 'scale(2)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
          >
            {image}
          </div>
        </button>

        <div className="pointer-events-none absolute top-5 left-5 flex flex-col items-start gap-2">
          {off > 0 && <Badge tone="sale">-{off}%</Badge>}
          {product.tags.map((t) => (
            <Badge key={t} tone="soft">
              {tagLabels[t]}
            </Badge>
          ))}
        </div>
        <span
          className={cn(
            'pointer-events-none absolute right-5 bottom-5 hidden items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-forest-900 shadow-soft backdrop-blur transition-opacity sm:flex',
            zoom && 'opacity-0'
          )}
        >
          <ZoomIn className="h-3.5 w-3.5" /> Hover to zoom · click to expand
        </span>
        <span className="pointer-events-none absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-soft sm:hidden">
          <Expand className="h-4 w-4 text-forest-900" />
        </span>
        {product.stock <= 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-cream-50/25">
            <span className="rounded-full bg-forest-900 px-5 py-2 text-sm font-semibold text-cream-50">Sold out</span>
          </div>
        )}
      </motion.div>

      {createPortal(
        <AnimatePresence>
          {full && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={product.name}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setFull(false)}
              className="fixed inset-0 z-[95] flex cursor-zoom-out items-center justify-center bg-forest-950/90 p-4 backdrop-blur-md sm:p-10"
            >
              <motion.div
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.92, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="aspect-square max-h-full w-full max-w-[min(85vh,900px)] overflow-hidden rounded-[2rem]"
                style={{ background: tint }}
              >
                {image}
              </motion.div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setFull(false)}
                className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest-900 shadow-lift transition hover:rotate-90"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  )
}
