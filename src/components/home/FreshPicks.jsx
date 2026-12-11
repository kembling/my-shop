import { motion } from 'framer-motion'
import { ArrowRight, CalendarDays } from 'lucide-react'
import Button from '../common/Button'
import ProductCard from '../products/ProductCard'
import { getProduct } from '../../data/products'
import produceCutout from '../../assets/fruits_vegetables.png'

// December is mid-summer in South Africa: stone fruit, mangoes and grapes.
const inSeason = ['Mangoes', 'Grapes', 'Litchis', 'Peaches', 'Watermelon', 'Tomatoes']
const picks = ['p004', 'p005', 'p010', 'p006'].map(getProduct).filter(Boolean)

export default function FreshPicks() {
  const month = new Date().toLocaleString('en-ZA', { month: 'long' })

  return (
    <section id="fresh-picks" className="container-page scroll-mt-40 py-20">
      <div className="grid gap-4 lg:grid-cols-[1fr_1.25fr]">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col overflow-hidden rounded-[2rem] bg-[#e8f3d6] p-7 sm:p-9"
        >
          <p className="eyebrow flex items-center gap-2">
            <CalendarDays className="h-3.5 w-3.5" /> Fresh picks · {month}
          </p>
          <h2 className="display-md mt-4">Summer&apos;s sweetest, at its peak.</h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-600">
            Our buyers taste before they buy. This month that means juicy Hoedspruit mangoes, Hex Valley grapes and
            sun-ripened tomatoes.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {inSeason.map((f) => (
              <span key={f} className="rounded-full bg-white/80 px-3 py-1.5 text-xs font-semibold text-forest-800">
                {f}
              </span>
            ))}
          </div>
          <Button to="/category/fruits-vegetables" iconRight={ArrowRight} className="relative z-10 mt-8 w-fit">
            Shop fruit &amp; veg
          </Button>
          <motion.img
            src={produceCutout}
            alt=""
            aria-hidden="true"
            className="pointer-events-none mt-6 -mb-16 w-[85%] self-end drop-shadow-2xl lg:mt-auto"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {picks.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
