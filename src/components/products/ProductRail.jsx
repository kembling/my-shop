import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from './ProductCard'

/**
 * Horizontal product slider. Native scroll with CSS snap does the work
 * (smooth on touch, keyboard and trackpad); the arrow buttons scroll by
 * roughly one viewport of cards.
 */
export default function ProductRail({ products, label }) {
  const ref = useRef(null)
  const scroll = (dir) => {
    const el = ref.current
    el?.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div className="mb-4 flex justify-end gap-2">
        <button type="button" onClick={() => scroll(-1)} aria-label={`Scroll ${label} left`} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest-900 shadow-soft transition hover:bg-forest-900 hover:text-cream-50">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label={`Scroll ${label} right`} className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest-900 shadow-soft transition hover:bg-forest-900 hover:text-cream-50">
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div
        ref={ref}
        aria-label={label}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pt-1 pb-6 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-10 lg:scroll-px-10 lg:px-10"
      >
        {products.map((p) => (
          <div key={p.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] md:w-[23.5%] xl:w-[18.8%]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </div>
  )
}
