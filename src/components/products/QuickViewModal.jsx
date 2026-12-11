import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, ShoppingBag, Truck } from 'lucide-react'
import Modal from '../common/Modal'
import Badge from '../common/Badge'
import Button from '../common/Button'
import Price from '../common/Price'
import Rating from '../common/Rating'
import QuantityStepper from '../common/QuantityStepper'
import { flyToCart } from '../../utils/flyToCart'
import { getCategory } from '../../data/categories'
import { isPhoto } from '../../data/products'
import { useCart, useWishlist } from '../../hooks/useStore'
import { discountPercent } from '../../utils/formatCurrency'
import { unitPrice } from '../../utils/product'
import { cn } from '../../utils/cn'

// A compact product page in a modal, opened from the card's "Quick view".
export default function QuickViewModal({ product, open, onClose }) {
  const [qty, setQty] = useState(1)
  const { addItem, getQty } = useCart()
  const { isWishlisted, toggle } = useWishlist()
  const category = getCategory(product.category)
  const off = discountPercent(product.price, product.originalPrice)
  const inTrolley = getQty(product.id)
  const liked = isWishlisted(product.id)

  function handleAdd() {
    flyToCart(document.querySelector('[role="dialog"] img'))
    addItem(product, qty)
    setQty(1)
    onClose()
  }

  return (
    <Modal open={open} onClose={onClose} className="sm:max-w-3xl sm:p-0">
      <div className="grid sm:grid-cols-2">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-3xl sm:rounded-l-[2rem] sm:rounded-r-none" style={{ background: category?.tint }}>
          <img loading="lazy" decoding="async"
            src={product.image}
            alt={product.name}
            className={isPhoto(product) ? 'h-full w-full object-cover' : 'h-4/5 w-4/5 object-contain mix-blend-multiply'}
          />
          {off > 0 && <Badge tone="sale" className="absolute top-4 left-4">-{off}%</Badge>}
        </div>
        <div className="flex flex-col pt-6 sm:p-8">
          <Link to={`/category/${product.category}`} onClick={onClose} className="eyebrow hover:underline">
            {category?.name}
          </Link>
          <h2 className="mt-2 text-2xl leading-tight font-medium sm:text-3xl">{product.name}</h2>
          <p className="mt-1 text-sm text-ink-500">
            {product.brand} · {product.weight}
          </p>
          <Rating value={product.rating} count={product.reviews} size="md" className="mt-3" />
          <div className="mt-4 flex items-baseline gap-3">
            <Price price={product.price} originalPrice={product.originalPrice} size="lg" />
          </div>
          {unitPrice(product) && <p className="text-xs text-ink-400">{unitPrice(product)}</p>}
          <p className="mt-4 text-sm leading-relaxed text-ink-600">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <QuantityStepper value={qty} max={product.stock} onChange={setQty} tone="white" />
            <Button className="flex-1" icon={ShoppingBag} onClick={handleAdd}>
              Add to trolley
            </Button>
          </div>
          <div className="mt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => toggle(product)}
              aria-pressed={liked}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 transition hover:text-forest-900"
            >
              <Heart className={cn('h-4 w-4', liked && 'fill-tomato-500 text-tomato-500')} />
              {liked ? 'Saved to favourites' : 'Save to favourites'}
            </button>
            {inTrolley > 0 && <p className="text-xs text-forest-600">{inTrolley} in your trolley</p>}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-2xl bg-forest-50 p-3 text-xs text-forest-800">
            <Truck className="h-4 w-4 shrink-0" /> Same-day delivery when you order before 11:00
          </div>
          <Link
            to={`/product/${product.id}`}
            onClick={onClose}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:text-forest-900"
          >
            View full details <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </Modal>
  )
}
