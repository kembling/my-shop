import { Link } from 'react-router-dom'
import { ArrowUp, Clock, Mail, MapPin, Phone, ShieldCheck, Truck, Zap } from 'lucide-react'
import Logo from '../common/Logo'
import NewsletterForm from '../common/NewsletterForm'
import { InstagramIcon, FacebookIcon, XIcon, TikTokIcon, YouTubeIcon } from '../common/SocialIcons'
import { categories } from '../../data/categories'
import { DELIVERY, STORE } from '../../utils/constants'
import { formatCurrency } from '../../utils/formatCurrency'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: InstagramIcon },
  { label: 'Facebook', href: 'https://www.facebook.com/', icon: FacebookIcon },
  { label: 'X', href: 'https://x.com/', icon: XIcon },
  { label: 'TikTok', href: 'https://www.tiktok.com/', icon: TikTokIcon },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: YouTubeIcon },
]

const support = [
  { label: 'My account', to: '/account' },
  { label: 'Order history', to: '/account?tab=orders' },
  { label: 'Favourites', to: '/wishlist' },
  { label: 'Your trolley', to: '/cart' },
  { label: 'Sign in', to: '/login' },
  { label: 'Create an account', to: '/register' },
]

const deliveryInfo = [
  { icon: Clock, text: 'Delivery slots daily, 08:00 – 20:00' },
  { icon: Truck, text: `Free delivery over ${formatCurrency(DELIVERY.freeThreshold)}, otherwise ${formatCurrency(DELIVERY.fee)}` },
  { icon: Zap, text: `60-minute express for ${formatCurrency(DELIVERY.expressFee)}` },
  { icon: ShieldCheck, text: 'Freshness guaranteed or your money back' },
]

const payments = ['Visa', 'Mastercard', 'Instant EFT', 'SnapScan', 'Cash on delivery']

function FooterHeading({ children }) {
  return <h3 className="mb-4 font-sans text-xs font-bold tracking-[0.18em] text-lime-300 uppercase">{children}</h3>
}

export default function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-forest-950 text-cream-100">
      {/* Newsletter band */}
      <div className="container-page">
        <div className="relative -mb-px grid gap-8 border-b border-white/10 py-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow text-lime-300!">The Thursday list</p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-cream-50! sm:text-4xl">
              Weekly specials, seasonal recipes &amp; first dibs on new arrivals.
            </h2>
          </div>
          <NewsletterForm tone="dark" className="lg:max-w-lg lg:justify-self-end lg:w-full" />
        </div>
      </div>

      {/* Link columns */}
      <div className="container-page grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream-200/70">
            A South African fresh market online: produce from local farms, a proper butchery and a bakery that
            starts at 4am, delivered to your door.
          </p>
          <div className="mt-6 space-y-2.5 text-sm">
            <a href={`tel:${STORE.supportPhone.replace(/\s/g, '')}`} className="flex items-center gap-2.5 text-cream-200/80 hover:text-lime-300">
              <Phone className="h-4 w-4" /> {STORE.supportPhone} (toll-free)
            </a>
            <a href={`mailto:${STORE.supportEmail}`} className="flex items-center gap-2.5 text-cream-200/80 hover:text-lime-300">
              <Mail className="h-4 w-4" /> {STORE.supportEmail}
            </a>
            <p className="flex items-center gap-2.5 text-cream-200/80">
              <MapPin className="h-4 w-4" /> 14 Fredman Drive, Sandton, 2196
            </p>
          </div>
          <div className="mt-6 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Fennel on ${label}`}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-cream-100 ring-1 ring-white/10 transition hover:bg-lime-300 hover:text-forest-900"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <FooterHeading>Shop</FooterHeading>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/shop?filter=deals" className="font-semibold text-lime-300 hover:text-lime-200">
                This week&apos;s specials
              </Link>
            </li>
            {categories.slice(0, 8).map((c) => (
              <li key={c.slug}>
                <Link to={`/category/${c.slug}`} className="text-cream-200/75 transition hover:text-cream-50">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/shop" className="text-cream-200/75 transition hover:text-cream-50">
                All products →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <FooterHeading>Customer care</FooterHeading>
          <ul className="space-y-2.5 text-sm">
            {support.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-cream-200/75 transition hover:text-cream-50">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <FooterHeading>Delivery</FooterHeading>
          <ul className="space-y-3.5 text-sm">
            {deliveryInfo.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-3 text-cream-200/80">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-lime-300">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="pt-1.5">{text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-cream-200/50">
            Now delivering in Johannesburg, Pretoria, Cape Town, Stellenbosch, Durban and the KZN North Coast.
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-cream-200/50 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1">
            <p>© {new Date().getFullYear()} Fennel Fresh Market. All prices in ZAR and include VAT.</p>
            <p>A demo shop built with React: no real orders, deliveries or payments. Photos via Unsplash.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {payments.map((p) => (
              <span key={p} className="rounded-md border border-white/10 px-2 py-1 font-semibold text-cream-200/70">
                {p}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 self-start font-semibold text-cream-200/80 hover:text-lime-300 lg:self-auto"
          >
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Oversized wordmark: a quiet editorial sign-off */}
      <p
        aria-hidden="true"
        className="pointer-events-none -mb-[0.22em] text-center font-display text-[24vw] leading-none font-semibold tracking-tighter text-white/[0.035] select-none"
      >
        fennel
      </p>
    </footer>
  )
}
