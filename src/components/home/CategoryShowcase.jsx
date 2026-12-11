import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../common/SectionHeading'
import CategoryCard from '../categories/CategoryCard'
import { categories } from '../../data/categories'

// Bento grid: Fruit & Veg leads as a 2×2 tile, Meat spans two columns, the
// remaining photographed aisles fill 1×1 tiles, and a dark tile lists the
// aisles we don't have photography for yet, so all 14 stay one tap away.
export default function CategoryShowcase() {
  const withImages = categories.filter((c) => c.image)
  const [lead, wide, ...rest] = withImages
  const others = categories.filter((c) => !c.image)

  return (
    <section id="categories" className="container-page scroll-mt-40 py-20 lg:py-28">
      <SectionHeading
        eyebrow="Shop by aisle"
        title="Everything for the week, under one roof"
        description="Fourteen aisles, from the farm stall to the bathroom cabinet, with the same care as your local market."
      />

      <div className="grid auto-rows-[190px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
        <CategoryCard category={lead} size="lg" className="col-span-2 row-span-2" />
        <CategoryCard category={wide} size="wide" index={1} className="col-span-2" />
        {rest.map((c, i) => (
          <CategoryCard key={c.slug} category={c} index={i + 2} />
        ))}

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="flex flex-col justify-between rounded-[1.75rem] bg-forest-900 p-5 text-cream-50 sm:p-6"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-lime-300 uppercase">More aisles</p>
            <ul className="mt-2.5 space-y-1 sm:space-y-1.5">
              {others.map((c) => (
                <li key={c.slug}>
                  <Link to={`/category/${c.slug}`} className="group flex items-center gap-2 text-sm text-cream-100 hover:text-lime-300">
                    <c.icon className="h-4 w-4 text-lime-300/80" /> {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-semibold text-lime-300 hover:text-lime-200">
            All {categories.length} aisles <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
