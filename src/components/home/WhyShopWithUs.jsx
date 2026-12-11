import { motion } from 'framer-motion'
import { BadgePercent, Leaf, MousePointerClick, ShieldCheck, Truck } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import { cn } from '../../utils/cn'

const reasons = [
  {
    icon: Leaf,
    title: 'Fresh quality groceries',
    text: 'Hand-picked by our shoppers every morning. If it isn’t fresh, it’s free: no questions, no fuss.',
    stat: '200+',
    statLabel: 'local farms & makers',
    featured: true,
  },
  { icon: Truck, title: 'Convenient delivery', text: 'Choose a one-hour slot from 08:00 to 20:00, or get it in 60 minutes.' },
  { icon: ShieldCheck, title: 'Secure checkout', text: 'Pay by card, Instant EFT or on delivery. Your details stay protected.' },
  { icon: BadgePercent, title: 'Great prices', text: 'Weekly specials, mix & match deals and 2% back with Fennel Rewards.' },
  { icon: MousePointerClick, title: 'Easy shopping', text: 'Re-order favourites in a tap, save lists and swap items before we pick.' },
]

export default function WhyShopWithUs() {
  return (
    <section className="container-page py-20">
      <SectionHeading eyebrow="Why Fennel" title="A better way to do the weekly shop" align="center" />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <motion.div
            key={r.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className={cn('group', r.featured && 'md:col-span-2 lg:row-span-2')}
          >
            <div
              className={cn(
                'flex h-full flex-col rounded-[1.75rem] p-7 transition duration-300 ease-[var(--ease-premium)] group-hover:-translate-y-1.5 group-hover:shadow-lift',
                r.featured ? 'grain bg-forest-900 text-cream-50' : 'bg-white shadow-soft'
              )}
            >
            <span
              className={cn(
                'flex h-12 w-12 items-center justify-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6',
                r.featured ? 'bg-lime-300 text-forest-900' : 'bg-forest-50 text-forest-700'
              )}
            >
              <r.icon className="h-6 w-6" strokeWidth={1.8} />
            </span>
            <h3 className={cn('mt-6 font-medium', r.featured ? 'text-3xl text-cream-50! sm:text-4xl' : 'text-xl')}>{r.title}</h3>
            <p className={cn('mt-2 leading-relaxed', r.featured ? 'max-w-md text-cream-200/80' : 'text-sm text-ink-500')}>{r.text}</p>
            {r.stat && (
              <div className="mt-auto flex items-end gap-3 pt-10">
                <span className="font-display text-7xl leading-none text-lime-300">{r.stat}</span>
                <span className="pb-2 text-sm text-cream-200/70">{r.statLabel}</span>
              </div>
            )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
