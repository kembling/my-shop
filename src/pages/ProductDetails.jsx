import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { createPortal } from 'react-dom'
import {
  BellOff, BellRing, Clock, Heart, Leaf, MapPin, RefreshCcw, Share2, ShieldCheck, ShoppingBasket, Snowflake, Truck,
} from 'lucide-react'
import Breadcrumbs from '../components/common/Breadcrumbs'
import Button from '../components/common/Button'
import QuantityStepper from '../components/common/QuantityStepper'
import Rating from '../components/common/Rating'
import ProductGallery from '../components/products/ProductGallery'
import ProductReviews from '../components/products/ProductReviews'
import ProductRail from '../components/products/ProductRail'
import SectionHeading from '../components/common/SectionHeading'
import LocationSelector from '../components/layout/LocationSelector'
import NotFound from './NotFound'
import { getCategory, subSlug } from '../data/categories'
import { getAvailability, getProduct, isPhoto, products } from '../data/products'
import { deliveryInfo, storageByCategory } from '../data/productInfo'
import { getDistribution } from '../data/reviews'
import { useCart, useToast, useUser, useWishlist } from '../hooks/useStore'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { readRecentlyViewed, recordView } from '../utils/recentlyViewed'
import { getNextSlot } from '../utils/delivery'
import { formatCurrency } from '../utils/formatCurrency'
import { savings, tagLabels, unitPrice } from '../utils/product'
import { DELIVERY, STORAGE_KEYS } from '../utils/constants'
import { cn } from '../utils/cn'
import { flyToCart } from '../utils/flyToCart'

/**
 * Route wrapper: looks the product up and renders the page with
 * key={id}. Changing the key when you click a related product makes React
 * start the page fresh (quantity back to 1, first tab, top of page),
 * instead of carrying state over from the previous product.
 */
export default function ProductPage() {
  const { id } = useParams()
  const product = getProduct(id)
  useDocumentTitle(product ? product.name : 'Product not found')
  if (!product) return <NotFound />
  return <ProductDetails key={id} product={product} />
}

const ease = [0.22, 1, 0.36, 1]

function ProductDetails({ product }) {
  const category = getCategory(product.category)
  const { addItem, getQty, subtotal, freeDeliveryRemaining } = useCart()
  const { toggle, isWishlisted } = useWishlist()
  const { location } = useUser()
  const { toast } = useToast()
  const [alerts, setAlerts] = useLocalStorage(STORAGE_KEYS.stockAlerts, [])
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('details')
  const [locationOpen, setLocationOpen] = useState(false)
  const [recent] = useState(() => readRecentlyViewed().filter((x) => x !== product.id).map(getProduct).filter(Boolean))
  const buyRef = useRef(null)
  const tabsRef = useRef(null)
  const [showSticky, setShowSticky] = useState(false)

  const availability = getAvailability(product)
  const soldOut = availability === 'out-of-stock'
  const inCart = getQty(product.id)
  const maxQty = Math.max(1, product.stock - inCart)
  const saved = savings(product)
  const unit = unitPrice(product)
  const wished = isWishlisted(product.id)
  const alertOn = alerts.includes(product.id)
  const slot = getNextSlot()
  const reviewCount = getDistribution(product).reduce((a, d) => a + d.count, 0)

  // Remember the visit (for the "Recently viewed" rail on other products).
  useEffect(() => recordView(product.id), [product.id])

  // Show the sticky mobile buy bar once the buy box has scrolled up out of
  // view. A passive scroll listener, throttled to one check per frame.
  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      const box = buyRef.current?.getBoundingClientRect()
      if (box) setShowSticky(box.bottom < 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    check()
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .sort((a, b) => (b.subcategory === product.subcategory) - (a.subcategory === product.subcategory) || b.reviews - a.reviews)
    .slice(0, 10)
  const alternatives = soldOut
    ? products.filter((p) => p.id !== product.id && p.category === product.category && p.stock > 0).slice(0, 3)
    : []

  function add() {
    flyToCart(document.querySelector('[data-fly-root] img'))
    addItem(product, qty)
    setQty(1)
  }

  function toggleAlert() {
    setAlerts((a) => (alertOn ? a.filter((x) => x !== product.id) : [...a, product.id]))
    toast(
      alertOn
        ? { tone: 'info', title: 'Alert removed', description: `We won’t notify you about ${product.name}.` }
        : { title: 'We’ll let you know', description: `You’ll be first to hear when ${product.name} is back.` }
    )
  }

  async function share() {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: product.name, text: `${product.name} on Fennel`, url })
        return
      }
      await navigator.clipboard.writeText(url)
      toast({ title: 'Link copied', description: 'Paste it anywhere to share this product.' })
    } catch (err) {
      if (err?.name !== 'AbortError') toast({ tone: 'info', title: 'Couldn’t copy the link', description: url })
    }
  }

  function openReviews() {
    setTab('reviews')
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const tabs = [
    { id: 'details', label: 'Details' },
    { id: 'storage', label: 'Storage & care' },
    { id: 'delivery', label: 'Delivery & returns' },
    { id: 'reviews', label: `Reviews (${reviewCount.toLocaleString('en-ZA')})` },
  ]

  const facts = [
    ['Brand', product.brand],
    ['Size', product.weight],
    ['Aisle', category?.name],
    ['Sub-aisle', product.subcategory],
    unit && ['Unit price', unit],
    ['Product code', product.id.toUpperCase()],
  ].filter(Boolean)

  return (
    <div className="container-page pt-6 pb-16 lg:pt-8">
      <Breadcrumbs
        items={[
          { label: 'Shop', to: '/shop' },
          { label: category.name, to: `/category/${category.slug}` },
          { label: product.subcategory, to: `/category/${category.slug}?sub=${subSlug(product.subcategory)}` },
          { label: product.name },
        ]}
      />

      <div className="mt-6 grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className="md:sticky md:top-[120px] md:self-start lg:top-[150px]">
          <ProductGallery product={product} tint={category.tint} />
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.1 }}>
          <Link to={`/shop?brand=${encodeURIComponent(product.brand)}`} className="text-xs font-bold tracking-[0.15em] text-forest-500 uppercase hover:text-forest-900">
            {product.brand}
          </Link>
          <h1 className="display-md mt-2">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ink-500">
            <button type="button" onClick={openReviews} className="transition hover:opacity-70">
              <Rating value={product.rating} count={reviewCount} size="md" />
            </button>
            <span>{product.weight}</span>
            {unit && <span>{unit}</span>}
          </div>

          <div className="mt-6 flex flex-wrap items-end gap-3">
            <span className="font-display text-5xl leading-none text-forest-900 tabular-nums">{formatCurrency(product.price)}</span>
            {saved > 0 && (
              <>
                <span className="pb-1 text-lg text-ink-400 tabular-nums line-through">{formatCurrency(product.originalPrice)}</span>
                <span className="mb-1 rounded-full bg-tomato-500 px-3 py-1 text-xs font-bold text-white">Save {formatCurrency(saved)}</span>
              </>
            )}
          </div>

          <p
            className={cn(
              'mt-4 flex items-center gap-2 text-sm font-semibold',
              soldOut ? 'text-tomato-500' : availability === 'low-stock' ? 'text-honey-400' : 'text-forest-600'
            )}
          >
            <span className={cn('h-2 w-2 rounded-full', soldOut ? 'bg-tomato-500' : availability === 'low-stock' ? 'animate-pulse bg-honey-400' : 'bg-forest-500')} />
            {soldOut ? 'Sold out. Restocking soon' : availability === 'low-stock' ? `Only ${product.stock} left, order soon` : 'In stock and ready to deliver'}
          </p>

          <p className="mt-5 max-w-xl leading-relaxed text-ink-600">{product.description}</p>

          {product.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {product.tags.map((t) => (
                <Link key={t} to={`/shop?tag=${t}`} className="flex items-center gap-1.5 rounded-full bg-lime-100 px-3 py-1.5 text-xs font-semibold text-forest-800 transition hover:bg-lime-200">
                  <Leaf className="h-3.5 w-3.5" /> {tagLabels[t]}
                </Link>
              ))}
            </div>
          )}

          {/* Buy box */}
          <div ref={buyRef} className="mt-8 rounded-[1.75rem] bg-white p-5 shadow-soft sm:p-6">
            {soldOut ? (
              <div>
                <Button variant={alertOn ? 'outline' : 'primary'} size="lg" icon={alertOn ? BellOff : BellRing} className="w-full" onClick={toggleAlert}>
                  {alertOn ? 'Cancel back-in-stock alert' : 'Notify me when it’s back'}
                </Button>
                {alternatives.length > 0 && (
                  <div className="mt-5">
                    <p className="mb-2 text-xs font-semibold tracking-wider text-ink-400 uppercase">In stock alternatives</p>
                    <div className="space-y-2">
                      {alternatives.map((p) => (
                        <Link key={p.id} to={`/product/${p.id}`} className="flex items-center gap-3 rounded-2xl p-2 transition hover:bg-cream-100">
                          <img loading="lazy" decoding="async" src={p.image} alt="" className={cn('h-12 w-12 rounded-xl bg-cream-100', isPhoto(p) ? 'object-cover' : 'object-contain p-1 mix-blend-multiply')} />
                          <span className="flex-1 text-sm font-semibold text-forest-900">{p.name}</span>
                          <span className="text-sm font-bold text-forest-900 tabular-nums">{formatCurrency(p.price)}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Wraps the button under the stepper when the column is narrow
                    (phones, and the two-column tablet layout). */}
                <div className="flex flex-wrap gap-3">
                  <QuantityStepper value={qty} onChange={setQty} max={maxQty} size="lg" tone="white" className="grow justify-between sm:grow-0 sm:justify-start" />
                  <Button size="lg" icon={ShoppingBasket} className="min-w-[16rem] flex-1" onClick={add} disabled={inCart >= product.stock}>
                    {inCart >= product.stock ? 'All stock is in your trolley' : `Add ${qty > 1 ? `${qty} ` : ''}to trolley · ${formatCurrency(product.price * qty)}`}
                  </Button>
                </div>
                <AnimatePresence initial={false}>
                  {inCart > 0 && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden text-center text-sm text-ink-500"
                    >
                      <span className="block pt-3">
                        <strong className="text-forest-900">{inCart}</strong> already in your trolley · trolley total{' '}
                        <strong className="text-forest-900">{formatCurrency(subtotal)}</strong>
                      </span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => toggle(product)}
                aria-pressed={wished}
                className={cn(
                  'flex h-11 items-center justify-center gap-2 rounded-full text-sm font-semibold transition',
                  wished ? 'bg-tomato-50 text-tomato-500' : 'bg-cream-100 text-forest-900 hover:bg-lime-200'
                )}
              >
                <motion.span key={String(wished)} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500, damping: 15 }}>
                  <Heart className={cn('h-4 w-4', wished && 'fill-current')} />
                </motion.span>
                {wished ? 'Saved' : 'Save'}
              </button>
              <button type="button" onClick={share} className="flex h-11 items-center justify-center gap-2 rounded-full bg-cream-100 text-sm font-semibold text-forest-900 transition hover:bg-lime-200">
                <Share2 className="h-4 w-4" /> Share
              </button>
            </div>
          </div>

          {/* Delivery card */}
          <div className="mt-4 space-y-3 rounded-[1.75rem] border border-ink-200/70 p-5 text-sm sm:p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest-500" />
              <p className="flex-1 text-ink-600">
                Delivering to <strong className="text-forest-900">{location.suburb}</strong>, about {location.eta} min
              </p>
              <button type="button" onClick={() => setLocationOpen(true)} className="font-semibold text-forest-700 hover:underline">
                Change
              </button>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest-500" />
              <p className="text-ink-600">
                Next slot: <strong className="text-forest-900">{slot.label}</strong>
              </p>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="mt-0.5 h-4.5 w-4.5 shrink-0 text-forest-500" />
              <div className="flex-1">
                <p className="text-ink-600">
                  {freeDeliveryRemaining > 0 ? (
                    <>
                      Add <strong className="text-forest-900">{formatCurrency(freeDeliveryRemaining)}</strong> more for free delivery
                    </>
                  ) : (
                    <strong className="text-forest-700">Your order qualifies for free delivery</strong>
                  )}
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-100">
                  <motion.div
                    className="h-full rounded-full bg-lime-400"
                    initial={false}
                    animate={{ width: `${Math.min(100, (subtotal / DELIVERY.freeThreshold) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs text-ink-600">
            {[
              [ShieldCheck, 'Freshness guaranteed'],
              [Snowflake, 'Cold-chain delivery'],
              [RefreshCcw, 'Easy refunds'],
            ].map(([Icon, label]) => (
              <div key={label} className="rounded-2xl bg-white/60 px-2 py-3">
                <Icon className="mx-auto h-5 w-5 text-forest-500" />
                <p className="mt-1.5 font-semibold">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <section ref={tabsRef} className="mt-16 scroll-mt-40">
        <div role="tablist" aria-label="Product information" className="no-scrollbar flex gap-1 overflow-x-auto border-b border-ink-200">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={cn('relative shrink-0 px-4 py-3.5 text-sm font-semibold transition', tab === t.id ? 'text-forest-900' : 'text-ink-500 hover:text-forest-900')}
            >
              {t.label}
              {tab === t.id && <motion.span layoutId="pdp-tab" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-forest-900" />}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            id={`panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="pt-8"
          >
            {tab === 'details' && (
              <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
                <div>
                  <h2 className="text-2xl font-medium">About this product</h2>
                  <p className="mt-3 leading-relaxed text-ink-600">{product.description}</p>
                  <p className="mt-3 leading-relaxed text-ink-600">
                    Sourced by our {category.name.toLowerCase()} buyers and checked at our store before it goes into your bag. If it doesn’t meet your standards, we’ll refund it, no questions asked.
                  </p>
                </div>
                <dl className="overflow-hidden rounded-[1.5rem] bg-white shadow-soft">
                  {facts.map(([k, v], i) => (
                    <div key={k} className={cn('flex justify-between gap-4 px-5 py-3.5 text-sm', i % 2 && 'bg-cream-50')}>
                      <dt className="text-ink-500">{k}</dt>
                      <dd className="text-right font-semibold text-forest-900">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {tab === 'storage' && (
              <div className="max-w-2xl rounded-[1.5rem] bg-white p-6 shadow-soft">
                <h2 className="text-2xl font-medium">Storage & care</h2>
                <p className="mt-3 leading-relaxed text-ink-600">{storageByCategory[product.category]}</p>
              </div>
            )}
            {tab === 'delivery' && (
              <div className="grid gap-4 md:grid-cols-3">
                {deliveryInfo.map((text, i) => {
                  const Icon = [Snowflake, RefreshCcw, ShieldCheck][i]
                  return (
                    <div key={i} className="rounded-[1.5rem] bg-white p-6 shadow-soft">
                      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-lime-200">
                        <Icon className="h-5 w-5 text-forest-900" />
                      </span>
                      <p className="mt-3 text-sm leading-relaxed text-ink-600">{text}</p>
                    </div>
                  )
                })}
                <p className="text-sm text-ink-500 md:col-span-3">
                  Delivery costs {formatCurrency(DELIVERY.fee)}, or is free on orders over {formatCurrency(DELIVERY.freeThreshold)}. Express (within 60 minutes) is {formatCurrency(DELIVERY.expressFee)}.
                </p>
              </div>
            )}
            {tab === 'reviews' && <ProductReviews product={product} />}
          </motion.div>
        </AnimatePresence>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading eyebrow="You might also like" title={`More from ${category.short.toLowerCase()}`} />
          <ProductRail products={related} label="Related products" />
        </section>
      )}

      {recent.length > 0 && (
        <section className="mt-12">
          <SectionHeading eyebrow="Pick up where you left off" title="Recently viewed" />
          <ProductRail products={recent} label="Recently viewed products" />
        </section>
      )}

      {/* Sticky buy bar (mobile and tablet). Portalled to <body> because the
          page-transition wrapper uses transform, which would otherwise make
          position: fixed relative to the page instead of the screen. */}
      {createPortal(
      <AnimatePresence>
        {showSticky && !soldOut && (
          <motion.div
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            exit={{ y: '110%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 36 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-100 bg-cream-50/95 p-3 shadow-lift backdrop-blur lg:hidden"
          >
            <div className="flex items-center gap-3">
              <img loading="lazy" decoding="async" src={product.image} alt="" className={cn('h-12 w-12 rounded-xl bg-white', isPhoto(product) ? 'object-cover' : 'object-contain p-1')} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-forest-900">{product.name}</p>
                <p className="text-sm font-bold text-forest-900 tabular-nums">{formatCurrency(product.price)}</p>
              </div>
              <Button size="sm" icon={ShoppingBasket} onClick={add} disabled={inCart >= product.stock}>
                Add{inCart > 0 ? ` (${inCart})` : ''}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>,
        document.body
      )}

      <LocationSelector open={locationOpen} onClose={() => setLocationOpen(false)} />
    </div>
  )
}
