import { Link } from 'react-router-dom'
import { ArrowLeft, ShoppingBasket } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '../components/common/Button'
import { categories } from '../data/categories'

export default function NotFound() {
  return (
    <section className="container-page py-20 text-center">
      <motion.div
        animate={{ rotate: [0, -8, 8, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1 }}
        className="mx-auto flex h-24 w-24 items-center justify-center rounded-[2rem] bg-lime-200"
      >
        <ShoppingBasket className="h-11 w-11 text-forest-900" strokeWidth={1.6} />
      </motion.div>
      <p className="eyebrow mt-8">Error 404</p>
      <h1 className="display-lg mt-3">This aisle is empty.</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-500">
        The page you&apos;re looking for has moved or never existed. Try one of our aisles instead.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button to="/" icon={ArrowLeft}>Back to home</Button>
        <Button to="/shop" variant="outline">Browse all products</Button>
      </div>
      <div className="mx-auto mt-12 flex max-w-3xl flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <Link
            key={c.slug}
            to={`/category/${c.slug}`}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-forest-900 shadow-soft transition hover:shadow-lift"
          >
            <c.icon className="h-4 w-4" /> {c.short}
          </Link>
        ))}
      </div>
    </section>
  )
}
