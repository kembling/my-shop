import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, Heart } from 'lucide-react'
import Badge from '../common/Badge'
import Price from '../common/Price'
import Rating from '../common/Rating'
import AddToCartControl from './AddToCartControl'
import QuickViewModal from './QuickViewModal'
import { getCategory } from '../../data/categories'
import { getAvailability, isPhoto } from '../../data/products'
import { useWishlist } from '../../hooks/useStore'
import { discountPercent, formatCurrency } from '../../utils/formatCurrency'
import { savings, tagLabels, unitPrice } from '../../utils/product'
import { cn } from '../../utils/cn'

/**
 * The shelf card. Designed like a real supermarket tile: packshot on the
 * aisle's tint, brand line, name, pack size with comparable unit price,
 * rating, shelf price with the "was" price, and a buy control that turns
 * into a quantity stepper once the item is in the trolley.
 */
export default function ProductCard({ product, className }) {
  const [quickView, setQuickView] = useState(false)
  const { isWishlisted, toggle } = useWishlist()
  const liked = isWishlisted(product.id)
  const availability = getAvailability(product)
  const off = discountPercent(product.price, product.originalPrice)
  const tint = getCategory(product.category)?.tint ?? '#f3efe2'
  const perUnit = unitPrice(product)
  const href = `/product/${product.id}`
  const photo = isPhoto(product)
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      {/* The outer div is the hover target and never moves; only the card
          inside lifts, so hovering its bottom edge can't flicker. */}
      <div className={cn('group h-full', className)}>
      <article className="relative flex h-full flex-col rounded-[1.6rem] bg-white p-2 shadow-soft transition duration-300 ease-[var(--ease-premium)] group-hover:-translate-y-1 group-hover:shadow-lift">
        {/* Packshot */}
        <div className="relative aspect-square overflow-hidden rounded-[1.2rem]" style={{ background: tint }}>
          <Link to={href} aria-label={product.name} className="absolute inset-0">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onLoad={() => setLoaded(true)}
              className={cn(
                'h-full w-full transition-[transform,opacity] duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.07]',
                photo ? 'object-cover' : 'object-contain p-5 mix-blend-multiply',
                // Fade in once downloaded, instead of popping in.
                !loaded ? 'opacity-0' : availability === 'out-of-stock' ? 'opacity-50 grayscale' : 'opacity-100'
              )}
            />
          </Link>

          <div className="pointer-events-none absolute top-2.5 left-2.5 flex flex-col items-start gap-1.5">
            {off > 0 && <Badge tone="sale">-{off}%</Badge>}
            {product.tags.slice(0, 1).map((t) => (
              <Badge key={t} tone="soft" className="bg-white/85 backdrop-blur">
                {tagLabels[t] ?? t}
              </Badge>
            ))}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.8 }}
            onClick={() => toggle(product)}
            aria-pressed={liked}
            aria-label={liked ? `Remove ${product.name} from favourites` : `Save ${product.name} to favourites`}
            className="absolute top-2.5 right-2.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-forest-900 shadow-soft backdrop-blur transition hover:scale-110"
          >
            <motion.span key={String(liked)} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 600, damping: 15 }}>
              <Heart className={cn('h-4 w-4', liked && 'fill-tomato-500 text-tomato-500')} />
            </motion.span>
          </motion.button>

          {availability === 'out-of-stock' && (
            <span className="absolute inset-x-0 bottom-3 mx-auto w-fit rounded-full bg-forest-900 px-3 py-1 text-xs font-semibold text-cream-50">
              Sold out
            </span>
          )}

          {availability !== 'out-of-stock' && (
            <button
              type="button"
              onClick={() => setQuickView(true)}
              className="absolute inset-x-3 bottom-3 hidden translate-y-3 items-center justify-center gap-2 rounded-full bg-white/95 py-2.5 text-xs font-semibold text-forest-900 opacity-0 shadow-soft backdrop-blur transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-forest-900 hover:text-cream-50 focus-visible:translate-y-0 focus-visible:opacity-100 lg:flex"
            >
              <Eye className="h-3.5 w-3.5" /> Quick view
            </button>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-1 flex-col px-2 pt-3 pb-1.5">
          <p className="text-[0.68rem] font-semibold tracking-wider text-ink-400 uppercase">{product.brand}</p>
          <Link to={href} className="mt-1 line-clamp-2 text-[0.95rem] leading-snug font-semibold text-forest-900 hover:underline">
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-ink-500">
            {product.weight}
            {perUnit && <span className="text-ink-400"> · {perUnit}</span>}
          </p>
          <div className="mt-1.5 flex items-center gap-2">
            <Rating value={product.rating} count={product.reviews} />
            {availability === 'low-stock' && <span className="text-[0.7rem] font-semibold text-[#b7791f]">Only {product.stock} left</span>}
          </div>

          <div className="mt-auto flex items-end justify-between gap-2 pt-3">
            <div className="min-w-0">
              <Price price={product.price} originalPrice={product.originalPrice} size="sm" className="flex-wrap gap-x-1.5 gap-y-0" />
              {savings(product) > 0 && (
                <p className="text-[0.7rem] font-semibold text-tomato-500">Save {formatCurrency(savings(product))}</p>
              )}
            </div>
            <AddToCartControl product={product} className="shrink-0" />
          </div>
        </div>
      </article>
      </div>

      <QuickViewModal product={product} open={quickView} onClose={() => setQuickView(false)} />
    </>
  )
}
