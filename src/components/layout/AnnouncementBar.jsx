import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, Truck, Sparkles, Clock } from 'lucide-react'
import { formatCurrency } from '../../utils/formatCurrency'
import { DELIVERY, STORE } from '../../utils/constants'

const messages = [
  { icon: Truck, text: `Free delivery on orders over ${formatCurrency(DELIVERY.freeThreshold)}`, to: '/shop' },
  { icon: Sparkles, text: 'Fennel Rewards: earn 2% back on every shop', to: '/register' },
  { icon: Clock, text: 'Order before 11:00 for same-day delivery', to: '/shop' },
]

// The thin dark strip above the header that every real supermarket has.
// One message rotates every 4.5 seconds.
export default function AnnouncementBar() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4500)
    return () => clearInterval(timer)
  }, [])

  const message = messages[index]
  const Icon = message.icon

  return (
    <div className="bg-forest-950 text-cream-100">
      <div className="container-page flex h-9 items-center justify-between gap-4 text-xs">
        <p className="hidden w-72 text-cream-200/70 lg:block">Delivering across Gauteng, Western Cape &amp; KZN</p>

        {/* Fixed-size slot: the box never changes width, so nothing around it
            moves. Both messages are absolutely positioned, so the outgoing and
            incoming text slide past each other vertically. */}
        <div className="relative h-full min-w-0 flex-1 overflow-hidden">
          <AnimatePresence initial={false}>
            <motion.div
              key={index}
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-100%', opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 flex items-center justify-center will-change-transform"
            >
              <Link to={message.to} className="inline-flex items-center gap-2 truncate font-medium hover:text-lime-300">
                <Icon className="h-3.5 w-3.5 shrink-0 text-lime-300" />
                <span className="truncate">{message.text}</span>
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        <a
          href={`tel:${STORE.supportPhone.replace(/\s/g, '')}`}
          className="hidden w-72 items-center justify-end gap-1.5 text-cream-200/70 transition hover:text-lime-300 sm:inline-flex"
        >
          <Phone className="h-3.5 w-3.5" />
          {STORE.supportPhone}
        </a>
      </div>
    </div>
  )
}
