import { motion } from 'framer-motion'
import { Clock, Heart, Sparkles, Truck } from 'lucide-react'
import { getProduct } from '../../data/products'

const perks = [
  [Sparkles, 'Earn 2 points for every R1 you spend'],
  [Truck, 'Free delivery on orders over R450'],
  [Heart, 'Save favourites and reorder in one tap'],
  [Clock, 'Your details remembered at checkout'],
]

const ease = [0.22, 1, 0.36, 1]

/** Two-column frame for sign in / register: brand panel + form card. */
export default function AuthLayout({ eyebrow, title, subtitle, children }) {
  const collage = ['p025', 'p033', 'p045'].map(getProduct).filter(Boolean)
  return (
    <div className="container-page py-8 lg:py-12">
      <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-soft lg:grid-cols-[1fr_1.1fr]">
        <div className="grain relative hidden overflow-hidden bg-forest-900 p-10 text-cream-50 lg:block xl:p-12">
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-lime-300/10 blur-3xl" />
          <p className="eyebrow text-lime-300!">Fennel Rewards</p>
          <h2 className="display-md mt-3 max-w-sm text-cream-50!">Your weekly shop, a little smarter.</h2>
          <ul className="mt-8 space-y-4">
            {perks.map(([Icon, text], i) => (
              <motion.li
                key={text}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.5, ease }}
                className="flex items-center gap-3 text-sm text-cream-200/90"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10">
                  <Icon className="h-4.5 w-4.5 text-lime-300" />
                </span>
                {text}
              </motion.li>
            ))}
          </ul>
          <div className="relative mt-12 h-48">
            {collage.map((p, i) => (
              <motion.img
                key={p.id}
                src={p.image}
                alt=""
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0, rotate: [-8, 5, -3][i] }}
                transition={{ delay: 0.3 + i * 0.1, duration: 0.8, ease }}
                className={['absolute top-4 left-0', 'absolute top-0 left-[30%] z-10', 'absolute top-8 left-[60%]'][i] + ' h-40 w-40 rounded-[1.5rem] object-cover shadow-lift ring-4 ring-forest-800'}
              />
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-10 xl:p-14">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="mx-auto max-w-md">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="display-md mt-2">{title}</h1>
            {subtitle && <p className="mt-2 text-ink-500">{subtitle}</p>}
            <div className="mt-8">{children}</div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
