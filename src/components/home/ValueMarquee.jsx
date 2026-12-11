import { Leaf, Truck, ShieldCheck, Sparkles, Store, Clock } from 'lucide-react'

const points = [
  { icon: Leaf, text: 'Sourced from 200+ local farms' },
  { icon: Truck, text: 'Free delivery over R450' },
  { icon: Clock, text: '60-minute express' },
  { icon: ShieldCheck, text: 'Freshness guaranteed or your money back' },
  { icon: Sparkles, text: 'Earn 2% back with Fennel Rewards' },
  { icon: Store, text: 'Proudly South African' },
]

// An endless ticker. The list is rendered twice and the track slides by
// exactly -50%, so the loop is seamless. Pauses on hover.
export default function ValueMarquee() {
  const row = [...points, ...points]
  return (
    <div className="group relative -rotate-1 overflow-hidden bg-forest-900 py-4 text-cream-50 shadow-lift">
      <div className="flex w-max animate-marquee gap-10 group-hover:[animation-play-state:paused]">
        {row.map(({ icon: Icon, text }, i) => (
          <span key={i} className="flex items-center gap-3 text-sm font-medium whitespace-nowrap" aria-hidden={i >= points.length}>
            <Icon className="h-4 w-4 text-lime-300" />
            {text}
            <span className="ml-7 h-1.5 w-1.5 rounded-full bg-lime-300/60" />
          </span>
        ))}
      </div>
    </div>
  )
}
