// Shown for the split second a page's code is downloading.
export default function PageLoader() {
  return (
    <div className="container-page pt-8 pb-16" aria-busy="true" aria-label="Loading page">
      <div className="skeleton h-4 w-40 rounded-full" />
      <div className="skeleton mt-6 h-56 w-full rounded-[2rem] sm:h-72" />
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="skeleton aspect-[3/4] rounded-[1.75rem]" />
        ))}
      </div>
    </div>
  )
}
