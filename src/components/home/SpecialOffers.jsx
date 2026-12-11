import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Flame, Timer } from 'lucide-react'
import Button from '../common/Button'
import SectionHeading from '../common/SectionHeading'
import ProductRail from '../products/ProductRail'
import { getDeals } from '../../data/products'
import { endOfWeek, useCountdown } from '../../hooks/useCountdown'
import meatCutout from '../../assets/meat_seafood.png'
import bakeryCutout from '../../assets/bakery.png'

const ease = [0.22, 1, 0.36, 1]
const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.8, delay, ease },
})

function CountdownBox({ value, label }) {
  return (
    <div className="flex w-16 flex-col items-center rounded-2xl bg-white/10 py-2.5 ring-1 ring-white/15 backdrop-blur">
      <span className="font-display text-2xl text-cream-50 tabular-nums">{String(value).padStart(2, '0')}</span>
      <span className="text-[0.6rem] font-semibold tracking-widest text-cream-200/60 uppercase">{label}</span>
    </div>
  )
}

export default function SpecialOffers() {
  const target = useMemo(() => endOfWeek(), [])
  const { days, hours, minutes, seconds } = useCountdown(target)
  // Deepest discounts first.
  const deals = useMemo(() => getDeals().sort((a, b) => b.originalPrice / b.price - a.originalPrice / a.price), [])

  return (
    <section id="specials" className="scroll-mt-40 py-20">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-[1.55fr_1fr]">
          {/* Lead promotion */}
          <motion.div {...reveal()} className="grain relative overflow-hidden rounded-[2rem] bg-forest-900 p-7 text-cream-50 sm:p-10 lg:min-h-[460px]">
            <div className="absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-lime-300/15 blur-2xl" />
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-2 rounded-full bg-tomato-500 px-3 py-1 text-xs font-bold">
                <Flame className="h-3.5 w-3.5" /> Weekend special
              </span>
              <h3 className="mt-5 font-display text-4xl leading-[1.02] text-cream-50 sm:text-5xl">
                Summer braai, <em className="font-normal text-lime-300">sorted.</em>
              </h3>
              <p className="mt-4 text-cream-200/80">
                Up to 30% off boerewors, chops, chicken and sides. Stock up before the weekend.
              </p>
              <p className="mt-7 flex items-center gap-2 text-xs font-semibold tracking-wider text-cream-200/70 uppercase">
                <Timer className="h-4 w-4 text-lime-300" /> Ends Sunday at midnight
              </p>
              <div className="mt-3 flex gap-2">
                <CountdownBox value={days} label="Days" />
                <CountdownBox value={hours} label="Hrs" />
                <CountdownBox value={minutes} label="Min" />
                <CountdownBox value={seconds} label="Sec" />
              </div>
              <Button to="/category/meat-poultry" variant="lime" size="lg" iconRight={ArrowRight} className="mt-8">
                Shop braai deals
              </Button>
            </div>
            <motion.img
              src={meatCutout}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-[-6%] bottom-[-4%] hidden w-[52%] drop-shadow-2xl md:block"
              animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* Secondary promotions */}
          <div className="grid gap-4">
            <motion.div {...reveal(0.1)} className="relative overflow-hidden rounded-[2rem] bg-lime-200 p-7">
              <p className="eyebrow relative z-10 text-forest-700!">Mix &amp; match</p>
              <h3 className="relative z-10 mt-2 max-w-[55%] text-3xl leading-tight font-medium">Any 3 cold drinks for R60</h3>
              <Button to="/category/beverages" size="sm" iconRight={ArrowRight} className="relative z-10 mt-5">
                Shop drinks
              </Button>
              <div className="pointer-events-none absolute right-3 -bottom-3 flex items-end">
                {['fanta', 'coca-cola', 'sprite'].map((n, i) => (
                  <img loading="lazy" decoding="async"
                    key={n}
                    src={`/images/products/${n}.png`}
                    alt=""
                    className="-ml-12 h-32 object-contain mix-blend-multiply first:ml-0 sm:h-40"
                    style={{ transform: `rotate(${(i - 1) * 8}deg)` }}
                  />
                ))}
              </div>
            </motion.div>

            <motion.div {...reveal(0.2)} className="relative overflow-hidden rounded-[2rem] bg-honey-50 p-7 ring-1 ring-honey-400/30">
              <p className="eyebrow text-[#8a5a00]!">Fresh from the oven</p>
              <h3 className="relative z-10 mt-2 max-w-[58%] text-3xl leading-tight font-medium">Baked at 4am, at your door by lunch</h3>
              <Button to="/category/bakery" size="sm" variant="outline" iconRight={ArrowRight} className="relative z-10 mt-5">
                Shop bakery
              </Button>
              <img loading="lazy" decoding="async" src={bakeryCutout} alt="" className="pointer-events-none absolute -right-6 -bottom-6 w-48 drop-shadow-xl sm:w-56" />
            </motion.div>
          </div>
        </div>

        <div className="mt-16">
          <SectionHeading
            eyebrow="On special this week"
            title="Prices you'll want to tell someone about"
            className="mb-2"
          />
          <ProductRail products={deals} label="Specials" />
        </div>
      </div>
    </section>
  )
}
