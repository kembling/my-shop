// Shimmering placeholder with the same shape as a ProductCard, shown while
// a grid "loads", so the layout doesn't jump when real cards arrive.
export default function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col rounded-[1.6rem] bg-white p-2 shadow-soft" aria-hidden="true">
      <div className="skeleton aspect-square rounded-[1.2rem]" />
      <div className="space-y-2 px-2 pt-3 pb-1.5">
        <div className="skeleton h-2.5 w-1/3" />
        <div className="skeleton h-4 w-4/5" />
        <div className="skeleton h-3 w-1/2" />
        <div className="flex items-end justify-between pt-3">
          <div className="skeleton h-5 w-20" />
          <div className="skeleton h-10 w-10 rounded-full" />
        </div>
      </div>
    </div>
  )
}
