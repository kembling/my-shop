import { motion } from 'framer-motion'
import { ArrowRight, Clock, LayoutGrid, Star, Truck, Zap } from 'lucide-react'
import Button from '../common/Button'
import AddToCartControl from '../products/AddToCartControl'
import heroPhoto from '../../assets/hero_bg.jpeg'
import produceCutout from '../../assets/fruits_vegetables.png'
import { getProduct } from '../../data/products'
import { useUser } from '../../hooks/useStore'
import { getNextSlot } from '../../utils/delivery'
import { formatCurrency } from '../../utils/formatCurrency'
import { DELIVERY } from '../../utils/constants'

const ease = [0.22, 1, 0.36, 1]
// Variants let a parent orchestrate its children: the container staggers,
// each child just declares how it moves from "hidden" to "show".
const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } }

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Circular "stamp" with text running around it, slowly rotating.
function FreshStamp() {
  return (
    <motion.svg
      viewBox="0 0 120 120"
      className="h-28 w-28 sm:h-32 sm:w-32"
      animate={{ rotate: 360 }}
      transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
      aria-hidden="true"
    >
      <defs>
        <path id="stamp-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="var(--color-lime-300)" />
      <text fontSize="10.5" fontWeight="700" letterSpacing="2.6" fill="var(--color-forest-900)">
        <textPath href="#stamp-circle">FRESH OR FREE · PICKED TODAY · </textPath>
      </text>
      <g transform="translate(60 60)">
        <circle r="22" fill="var(--color-forest-900)" />
        <path d="M0 10V-2m0 0c0-5 3-8 8-9-1 5-3.5 8-8 9Zm0 0c0-5-3-8-8-9 1 5 3.5 8 8 9Z" stroke="var(--color-lime-300)" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>
    </motion.svg>
  )
}

export default function HeroSection() {
  const { location } = useUser()
  const slot = getNextSlot()
  const spotlight = getProduct('p005') // grapes: a seasonal special

  return (
    <section className="relative overflow-hidden">
      {/* soft background shapes */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-lime-200/40 blur-3xl" />
      <div className="pointer-events-none absolute top-40 right-0 h-[420px] w-[420px] rounded-full bg-cream-300/50 blur-3xl" />

      <div className="container-page relative grid items-center gap-12 pt-8 pb-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-12 lg:pb-24">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-4 pl-1.5 text-xs font-semibold text-forest-900 shadow-soft">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime-300">
                <Truck className="h-3.5 w-3.5" />
              </span>
              Free delivery over {formatCurrency(DELIVERY.freeThreshold)} in {location.suburb}
            </span>
          </motion.div>

          <motion.h1 variants={item} className="mt-6 font-display text-5xl leading-[0.98] font-medium sm:text-6xl lg:text-[4.4rem] xl:text-[5rem]">
            Freshness delivered.
            <br />
            <span className="relative inline-block">
              <em className="font-normal text-forest-500 italic">Happiness</em>
              <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" aria-hidden="true">
                <motion.path
                  d="M4 14 C 80 4, 200 4, 296 12"
                  stroke="var(--color-lime-400)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.7, ease }}
                />
              </svg>
            </span>{' '}
            guaranteed.
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-lg text-lg leading-relaxed text-ink-600">
            Discover the freshest groceries and everyday essentials, delivered straight to your doorstep.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Button size="lg" iconRight={ArrowRight} to="/shop">
              Shop now
            </Button>
            <Button size="lg" variant="outline" icon={LayoutGrid} onClick={() => scrollToId('categories')}>
              Explore categories
            </Button>
          </motion.div>

          <motion.dl variants={item} className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-ink-200/70 pt-6">
            {[
              { icon: Star, value: '4.8', label: 'App rating, 12k reviews' },
              { icon: Zap, value: '60 min', label: 'Express delivery' },
              { icon: Clock, value: '08–20h', label: 'Delivery slots daily' },
            ].map(({ icon: Icon, value, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="flex items-center gap-1.5 font-display text-2xl text-forest-900">
                  <Icon className="h-4 w-4 text-forest-500" /> {value}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-ink-500">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[2.5rem] shadow-lift sm:aspect-[4/3.7]">
            <motion.img
              src={heroPhoto}
              alt="Fresh tomatoes, peppers, aubergines and herbs on a wooden table"
              className="h-full w-full object-cover"
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.6, ease }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/30 via-transparent to-transparent" />
          </div>

          {/* stamp */}
          <div className="absolute -top-6 -right-3 sm:-right-6">
            <FreshStamp />
          </div>

          {/* delivery slot card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 0.6 }, x: { delay: 0.6, duration: 0.8, ease }, y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
            className="absolute top-10 -left-3 flex items-center gap-3 rounded-2xl bg-white/95 p-3 pr-5 shadow-lift backdrop-blur sm:-left-8"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-900 text-lime-300">
              <Clock className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-[0.7rem] text-ink-500">Next delivery slot</span>
              <span className="block text-sm font-semibold text-forest-900">{slot.label}</span>
            </span>
          </motion.div>

          {/* spotlight product card, fully functional */}
          {spotlight && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8, ease }}
              className="absolute -right-2 -bottom-8 w-60 rounded-3xl bg-white p-3 shadow-lift sm:-right-8"
            >
              <div className="flex items-center gap-3">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-lime-100">
                  <img src={spotlight.image} alt="" className="h-14 w-14 object-contain mix-blend-multiply" />
                  <span className="absolute -top-1.5 -left-1.5 rounded-full bg-tomato-500 px-1.5 py-0.5 text-[0.6rem] font-bold text-white">
                    -{Math.round((1 - spotlight.price / spotlight.originalPrice) * 100)}%
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-forest-900">{spotlight.name}</p>
                  <p className="text-xs text-ink-500">{spotlight.weight}</p>
                  <p className="mt-0.5 text-sm font-bold text-forest-900">
                    {formatCurrency(spotlight.price)}{' '}
                    <span className="text-xs font-normal text-ink-400 line-through">{formatCurrency(spotlight.originalPrice)}</span>
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3">
                <span className="text-xs font-semibold text-forest-600">In season now</span>
                <AddToCartControl product={spotlight} />
              </div>
            </motion.div>
          )}

          {/* floating produce cut-out */}
          <motion.img
            src={produceCutout}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -left-10 hidden w-56 drop-shadow-2xl sm:block lg:w-64"
            initial={{ opacity: 0, y: 40, rotate: -8 }}
            animate={{ opacity: 1, y: [0, -12, 0], rotate: -4 }}
            transition={{ opacity: { delay: 1 }, rotate: { delay: 1 }, y: { duration: 6, repeat: Infinity, ease: 'easeInOut' } }}
          />
        </motion.div>
      </div>
    </section>
  )
}
