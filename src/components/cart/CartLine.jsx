import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, RefreshCw, Trash2 } from 'lucide-react'
import QuantityStepper from '../common/QuantityStepper'
import { getCategory } from '../../data/categories'
import { getProduct, isPhoto } from '../../data/products'
import { useCart, useWishlist } from '../../hooks/useStore'
import { formatCurrency } from '../../utils/formatCurrency'
import { unitPrice } from '../../utils/product'
import { cn } from '../../utils/cn'

/**
 * One trolley line. `compact` is used in the slide-out mini trolley;
 * the full version (trolley page) adds unit price, substitutes and
 * "Save for later".
 */
export default function CartLine({ line, compact = false, onNavigate }) {
  const { updateQty, removeItem, setSubstitute } = useCart()
  const { toggle, isWishlisted } = useWishlist()
  const product = getProduct(line.id) ?? line
  const tint = getCategory(line.category)?.tint ?? '#f4efe4'
  const onSale = line.originalPrice && line.originalPrice > line.price
  const atMax = line.qty >= line.stock
  const unit = unitPrice(product)

  function saveForLater() {
    if (!isWishlisted(line.id)) toggle(product)
    updateQty(line.id, 0)
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -40, height: 0, marginTop: 0, paddingTop: 0, paddingBottom: 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={cn('flex gap-4 overflow-hidden', compact ? 'py-4' : 'py-5')}
    >
      <Link
        to={`/product/${line.id}`}
        onClick={onNavigate}
        className={cn('shrink-0 overflow-hidden rounded-2xl', compact ? 'h-20 w-20' : 'h-24 w-24 sm:h-28 sm:w-28')}
        style={{ background: tint }}
      >
        <img loading="lazy" decoding="async"
          src={line.image}
          alt={line.name}
          className={cn('h-full w-full', isPhoto(line) ? 'object-cover' : 'object-contain p-2 mix-blend-multiply')}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[0.7rem] font-semibold tracking-wider text-ink-400 uppercase">{line.brand}</p>
            <Link to={`/product/${line.id}`} onClick={onNavigate} className="line-clamp-2 font-semibold text-forest-900 hover:underline">
              {line.name}
            </Link>
            <p className="mt-0.5 text-xs text-ink-500">
              {line.weight}
              {!compact && unit && ` · ${unit}`}
              {' · '}
              {formatCurrency(line.price)} each
            </p>
          </div>
          <div className="text-right">
            <p className="font-bold text-forest-900 tabular-nums">{formatCurrency(line.price * line.qty)}</p>
            {onSale && <p className="text-xs font-semibold text-tomato-500 tabular-nums">Save {formatCurrency((line.originalPrice - line.price) * line.qty)}</p>}
          </div>
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <QuantityStepper value={line.qty} onChange={(q) => (q <= 0 ? removeItem(line.id) : updateQty(line.id, q))} max={line.stock} removable size="sm" tone="white" />
          {!compact && (
            <div className="flex items-center gap-1 text-xs font-semibold">
              <button type="button" onClick={saveForLater} className="flex items-center gap-1.5 rounded-full px-3 py-2 text-ink-500 transition hover:bg-cream-100 hover:text-forest-900">
                <Heart className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Save for later</span>
              </button>
              <button type="button" onClick={() => removeItem(line.id)} className="flex items-center gap-1.5 rounded-full px-3 py-2 text-ink-500 transition hover:bg-tomato-50 hover:text-tomato-500">
                <Trash2 className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Remove</span>
              </button>
            </div>
          )}
        </div>

        {atMax && <p className="mt-2 text-xs font-semibold text-honey-400">That’s all the stock we have ({line.stock})</p>}

        {!compact && (
          <label className="mt-3 flex w-fit cursor-pointer items-center gap-2 text-xs text-ink-500">
            <input type="checkbox" checked={line.substitute !== false} onChange={(e) => setSubstitute(line.id, e.target.checked)} className="peer sr-only" />
            <span className="relative h-4.5 w-8 rounded-full bg-ink-200 transition peer-checked:bg-forest-900 peer-focus-visible:ring-4 peer-focus-visible:ring-forest-500/20 after:absolute after:top-0.5 after:left-0.5 after:h-3.5 after:w-3.5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-3.5" />
            <RefreshCw className="h-3.5 w-3.5" />
            {line.substitute !== false ? 'Substitute if out of stock' : 'Don’t substitute, refund instead'}
          </label>
        )}
      </div>
    </motion.li>
  )
}
