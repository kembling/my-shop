import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, PenLine, Star, ThumbsUp } from 'lucide-react'
import Button from '../common/Button'
import Modal from '../common/Modal'
import { getDistribution, getSeedReviews } from '../../data/reviews'
import { useLocalStorage } from '../../hooks/useLocalStorage'
import { useToast, useUser } from '../../hooks/useStore'
import { STORAGE_KEYS } from '../../utils/constants'
import { cn } from '../../utils/cn'

function Stars({ value, className }) {
  return (
    <div className={cn('flex gap-0.5', className)} aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((s) => (
        <Star key={s} className={cn('h-4 w-4', s <= Math.round(value) ? 'fill-honey-400 text-honey-400' : 'fill-ink-100 text-ink-200')} />
      ))}
    </div>
  )
}

const dateFmt = new Intl.DateTimeFormat('en-ZA', { day: 'numeric', month: 'short', year: 'numeric' })

/**
 * Rating summary, star filter, sortable review list, "helpful" votes and a
 * write-a-review form. Shoppers' own reviews and votes are kept in
 * localStorage, so they are still there after a refresh.
 */
export default function ProductReviews({ product }) {
  const { toast } = useToast()
  const { user } = useUser()
  const [allMine, setAllMine] = useLocalStorage(STORAGE_KEYS.reviews, {})
  const [votes, setVotes] = useLocalStorage('fennel:review-votes', [])
  const [starFilter, setStarFilter] = useState(null)
  const [sort, setSort] = useState('recent')
  const [writing, setWriting] = useState(false)

  const mine = useMemo(() => allMine[product.id] ?? [], [allMine, product.id])
  const seed = useMemo(() => getSeedReviews(product), [product])
  const distribution = useMemo(() => {
    const d = getDistribution(product)
    mine.forEach((r) => (d[5 - r.stars].count += 1))
    return d
  }, [product, mine])
  const total = distribution.reduce((a, d) => a + d.count, 0)
  // Same average as the product card, nudged by any reviews you've added.
  const average = (product.rating * product.reviews + mine.reduce((a, r) => a + r.stars, 0)) / (product.reviews + mine.length)

  const list = [...mine, ...seed]
    .filter((r) => !starFilter || r.stars === starFilter)
    .sort((a, b) =>
      sort === 'helpful'
        ? b.helpful + votes.includes(b.id) - (a.helpful + votes.includes(a.id))
        : sort === 'highest'
          ? b.stars - a.stars
          : sort === 'lowest'
            ? a.stars - b.stars
            : new Date(b.date) - new Date(a.date)
    )

  function submit(review) {
    setAllMine((all) => ({ ...all, [product.id]: [review, ...(all[product.id] ?? [])] }))
    setWriting(false)
    setStarFilter(null)
    setSort('recent')
    toast({ title: 'Thanks for your review!', description: 'It now appears at the top of the list.' })
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
      <div>
        <div className="rounded-[1.75rem] bg-white p-6 shadow-soft">
          <div className="flex items-end gap-3">
            <span className="font-display text-6xl leading-none text-forest-900">{average.toFixed(1)}</span>
            <div className="pb-1">
              <Stars value={average} />
              <p className="mt-1 text-xs text-ink-500">{total.toLocaleString('en-ZA')} ratings</p>
            </div>
          </div>
          <div className="mt-6 space-y-1">
            {distribution.map((d) => {
              const active = starFilter === d.stars
              return (
                <button
                  key={d.stars}
                  type="button"
                  onClick={() => setStarFilter(active ? null : d.stars)}
                  aria-pressed={active}
                  className={cn('flex w-full items-center gap-3 rounded-lg px-2 py-1.5 text-sm transition', active ? 'bg-lime-200' : 'hover:bg-cream-100')}
                >
                  <span className="w-8 text-left font-semibold text-ink-700">{d.stars}★</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink-100">
                    <motion.span
                      className="block h-full rounded-full bg-honey-400"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(d.count / Math.max(total, 1)) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </span>
                  <span className="w-10 text-right text-xs text-ink-500 tabular-nums">{d.count}</span>
                </button>
              )
            })}
          </div>
          <Button variant="outline" icon={PenLine} className="mt-6 w-full" onClick={() => setWriting(true)}>
            Write a review
          </Button>
        </div>
      </div>

      <div>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-ink-500">
            {starFilter ? (
              <>
                Showing {starFilter}-star reviews ·{' '}
                <button type="button" onClick={() => setStarFilter(null)} className="font-semibold text-forest-700 hover:underline">
                  show all
                </button>
              </>
            ) : (
              'Recent reviews from Fennel shoppers'
            )}
          </p>
          <label className="flex items-center gap-2 text-sm text-ink-500">
            Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm font-semibold text-forest-900 focus:border-forest-500 focus:outline-none">
              <option value="recent">Most recent</option>
              <option value="helpful">Most helpful</option>
              <option value="highest">Highest rated</option>
              <option value="lowest">Lowest rated</option>
            </select>
          </label>
        </div>

        {list.length === 0 ? (
          <div className="rounded-[1.75rem] bg-white p-10 text-center shadow-soft">
            <p className="font-semibold text-forest-900">No {starFilter}-star written reviews yet.</p>
            <p className="mt-1 text-sm text-ink-500">Bought this before? Be the first to share what you thought.</p>
          </div>
        ) : (
          <ul className="space-y-4">
            <AnimatePresence initial={false}>
              {list.map((r) => {
                const voted = votes.includes(r.id)
                return (
                  <motion.li
                    key={r.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={cn('rounded-[1.75rem] bg-white p-6 shadow-soft', r.mine && 'ring-2 ring-lime-300')}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <Stars value={r.stars} />
                      <span className="text-xs text-ink-400">{dateFmt.format(new Date(r.date))}</span>
                    </div>
                    <h4 className="mt-3 font-sans text-base font-bold text-forest-900">{r.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-600">{r.body}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="flex items-center gap-2 text-ink-500">
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-forest-100 font-bold text-forest-800">{r.name[0]}</span>
                        <span className="font-semibold text-ink-800">{r.name}</span>
                        {r.suburb && <span>· {r.suburb}</span>}
                        {r.mine ? (
                          <span className="rounded-full bg-lime-200 px-2 py-0.5 font-semibold text-forest-900">Your review</span>
                        ) : (
                          r.verified && (
                            <span className="flex items-center gap-1 font-semibold text-forest-600">
                              <BadgeCheck className="h-3.5 w-3.5" /> Verified buyer
                            </span>
                          )
                        )}
                      </span>
                      {!r.mine && (
                        <button
                          type="button"
                          aria-pressed={voted}
                          onClick={() => setVotes((v) => (voted ? v.filter((x) => x !== r.id) : [...v, r.id]))}
                          className={cn(
                            'flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold transition',
                            voted ? 'bg-forest-900 text-cream-50' : 'bg-cream-100 text-ink-600 hover:bg-lime-200 hover:text-forest-900'
                          )}
                        >
                          <ThumbsUp className="h-3.5 w-3.5" /> Helpful ({r.helpful + (voted ? 1 : 0)})
                        </button>
                      )}
                    </div>
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>
        )}
      </div>

      <Modal open={writing} onClose={() => setWriting(false)} title="Write a review" description={product.name}>
        {/* Remounted each time it opens (key), so the form always starts fresh. */}
        <ReviewForm key={String(writing)} defaultName={user?.firstName ?? user?.name ?? ''} onSubmit={submit} />
      </Modal>
    </div>
  )
}

function ReviewForm({ defaultName, onSubmit }) {
  const [stars, setStars] = useState(0)
  const [hover, setHover] = useState(0)
  const [name, setName] = useState(defaultName)
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [errors, setErrors] = useState({})
  const labels = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

  function handleSubmit(e) {
    e.preventDefault()
    const next = {}
    if (!stars) next.stars = 'Choose a star rating.'
    if (name.trim().length < 2) next.name = 'Add your name (at least 2 letters).'
    if (title.trim().length < 3) next.title = 'Give your review a short title.'
    if (body.trim().length < 15) next.body = 'Tell us a little more (at least 15 characters).'
    setErrors(next)
    if (Object.keys(next).length) return
    onSubmit({
      id: `mine-${Date.now()}`,
      mine: true,
      name: name.trim(),
      stars,
      title: title.trim(),
      body: body.trim(),
      date: new Date().toISOString(),
      helpful: 0,
    })
  }

  const field = (err) => cn('input', err && 'border-tomato-500 focus:border-tomato-500')

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-semibold text-ink-700">Your rating</p>
        <div className="flex items-center gap-3">
          <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                aria-label={`${s} star${s > 1 ? 's' : ''}`}
                aria-pressed={stars === s}
                onClick={() => {
                  setStars(s)
                  setErrors((er) => ({ ...er, stars: undefined }))
                }}
                onMouseEnter={() => setHover(s)}
                className="transition-transform active:scale-90"
              >
                <Star className={cn('h-8 w-8 transition-colors', s <= (hover || stars) ? 'fill-honey-400 text-honey-400' : 'fill-ink-100 text-ink-200')} />
              </button>
            ))}
          </div>
          <span className="text-sm font-semibold text-forest-900">{labels[hover || stars]}</span>
        </div>
        {errors.stars && <p className="mt-1.5 text-xs text-tomato-500">{errors.stars}</p>}
      </div>
      {[
        ['Your name', name, setName, 'name', 'input'],
        ['Review title', title, setTitle, 'title', 'input'],
        ['Your review', body, setBody, 'body', 'textarea'],
      ].map(([label, value, set, key, as]) => (
        <label key={key} className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink-700">{label}</span>
          {as === 'textarea' ? (
            <textarea rows={4} value={value} onChange={(e) => { set(e.target.value); setErrors((er) => ({ ...er, [key]: undefined })) }} placeholder="What did you like or dislike? How did you use it?" className={cn(field(errors[key]), 'h-auto resize-none py-3')} />
          ) : (
            <input value={value} onChange={(e) => { set(e.target.value); setErrors((er) => ({ ...er, [key]: undefined })) }} className={field(errors[key])} placeholder={key === 'title' ? 'Sum it up in a few words' : ''} />
          )}
          {errors[key] && <span className="mt-1.5 block text-xs text-tomato-500">{errors[key]}</span>}
        </label>
      ))}
      <Button type="submit" className="w-full">
        Post review
      </Button>
    </form>
  )
}
