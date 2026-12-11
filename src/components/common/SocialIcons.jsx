// Lucide v1 no longer ships brand logos, so these are simple outline marks
// drawn to match the rest of the icon set (24px grid, 1.8 stroke).
const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const InstagramIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
  </svg>
)

export const FacebookIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)

export const XIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 4l11.7 16H20L8.3 4H4z" />
    <path d="M4 20l6.8-6.8M13.2 10.8 20 4" />
  </svg>
)

export const TikTokIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M16 3c.4 2.6 2 4.2 4.5 4.5v3.3c-1.6 0-3.1-.5-4.5-1.4V15a6 6 0 1 1-6-6v3.4A2.6 2.6 0 1 0 12.6 15V3H16Z" />
  </svg>
)

export const YouTubeIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
)
