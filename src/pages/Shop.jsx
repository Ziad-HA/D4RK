import { useMemo, useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)
import { useSearchParams } from 'react-router-dom'
import { categories, collections, filterProducts } from '../data/products'
import ProductCard from '../components/ProductCard'

export default function Shop() {
  const rootRef = useRef(null)

  // Header rises in once; skipped entirely for reduced motion.
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      gsap.from('.shop-head > *', {
        opacity: 0,
        y: 28,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
      })
    },
    { scope: rootRef },
  )
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const collection = params.get('collection') || ''
  const q = params.get('q') || ''

  const list = useMemo(
    () => filterProducts({ category, collection, q }),
    [category, collection, q],
  )

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const title = category
    ? categories.find((c) => c.slug === category)?.name || 'Shop'
    : collection
      ? collections.find((c) => c.slug === collection)?.name || 'Shop'
      : q
        ? `Results for “${q}”`
        : 'All products'

  return (
    <div ref={rootRef} className="wrap py-10 sm:py-14">
      <div className="shop-head">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
          <span className="text-violet-soft">01</span> — Shop
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.1rem,8vw,4.5rem)] font-extrabold uppercase leading-[0.95] tracking-tight">
          {title}
          <span className="text-violet-soft">.</span>
        </h1>
        <p className="mt-3 text-sm text-neutral-500">
          {list.length} {list.length === 1 ? 'product' : 'products'} — cash on delivery across Egypt
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        <button
          type="button"
          onClick={() => {
            setParams({})
          }}
          aria-pressed={!category && !collection}
          className={`min-h-11 border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition active:scale-[0.97] ${!category && !collection ? 'border-violet bg-violet text-pure-white' : 'border-neutral-300 hover:border-violet-soft hover:text-violet-soft'}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.slug}
            type="button"
            onClick={() => setFilter('category', category === c.slug ? '' : c.slug)}
            aria-pressed={category === c.slug}
            className={`min-h-11 border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition active:scale-[0.97] ${category === c.slug ? 'border-violet bg-violet text-pure-white' : 'border-neutral-300 hover:border-violet-soft hover:text-violet-soft'}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-lg font-extrabold uppercase tracking-tight">
            Nothing here<span className="text-violet-soft">.</span>
          </p>
          <p className="mt-2 text-sm text-neutral-500">No products match that filter.</p>
          <button
            type="button"
            onClick={() => setParams({})}
            className="mt-6 min-h-11 border border-violet px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-soft transition hover:bg-violet hover:text-pure-white"
          >
            Show all products
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 sm:gap-y-12 md:grid-cols-3 lg:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  )
}
