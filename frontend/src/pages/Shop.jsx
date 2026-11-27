import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react'
import { products } from '../data/products'

const categories = [
  'ALL',
  'EVERYDAY COLLECTION',
  'OVERSIZED COLLECTION',
  'CORE COLLECTION',
  'GRAPHIC COLLECTION',
]

const formatPrice = (price) => `₹${price.toLocaleString('en-IN')}`

export default function Shop({ wishlist = [], setWishlist, setCart }) {
  const [category, setCategory] = useState('ALL')
  const [sort, setSort] = useState('featured')
  const [priceRange, setPriceRange] = useState('all')
  const [search, setSearch] = useState('')

  const visibleProducts = useMemo(() => {
    let result = [...products]

    if (category !== 'ALL') {
      result = result.filter((product) => product.category === category)
    }

    if (priceRange === 'under1500') {
      result = result.filter((product) => product.price < 1500)
    }

    if (priceRange === '1500to1700') {
      result = result.filter(
        (product) => product.price >= 1500 && product.price <= 1700
      )
    }

    if (priceRange === 'above1700') {
      result = result.filter((product) => product.price > 1700)
    }

    const query = search.trim().toLowerCase()

    if (query) {
      result = result.filter((product) =>
        `${product.name} ${product.category} ${product.color}`
          .toLowerCase()
          .includes(query)
      )
    }

    if (sort === 'price-low') {
      result.sort((a, b) => a.price - b.price)
    }

    if (sort === 'price-high') {
      result.sort((a, b) => b.price - a.price)
    }

    if (sort === 'newest') {
      result.sort((a, b) => b.id - a.id)
    }

    return result
  }, [category, priceRange, search, sort])

  const toggleWishlist = (id) => {
    if (!setWishlist) return

    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    )
  }

  return (
    <main className="min-h-screen bg-white text-[#171717]">

      {/* Shop Hero */}
      <section className="bg-[#f5f4f1] px-5 py-16 sm:px-10 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1472px]">
          <p className="mb-4 text-[10px] font-bold tracking-[0.25em] text-[#9a8061]">
            THE THREADRARE EDIT
          </p>

          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-5xl font-medium tracking-[-0.065em] sm:text-7xl">
                Shop all
                <span className="font-serif italic font-normal text-[#a58b69]">
                  .
                </span>
              </h1>

              <p className="mt-4 max-w-md text-sm leading-7 text-[#777]">
                Considered essentials. Clean silhouettes. Pieces made to
                become part of your everyday.
              </p>
            </div>

            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#888]">
              {products.length} DESIGNED PIECES
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-[1600px] px-5 py-10 sm:px-10 lg:px-14">

        {/* Filters */}
        <div className="flex flex-col gap-5 border-b border-black/10 pb-6">

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`border px-4 py-3 text-[9px] font-bold tracking-[0.13em] transition ${
                  category === item
                    ? 'border-black bg-black text-white'
                    : 'border-black/15 bg-white text-[#666] hover:border-black'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-center">

            {/* Search */}
            <label className="flex items-center gap-3 border-b border-black/20 py-3">
              <Search size={16} className="text-[#888]" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="SEARCH PRODUCTS"
                className="w-full bg-transparent text-[10px] tracking-[0.15em] outline-none placeholder:text-[#999]"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </label>

            {/* Price Filter */}
            <label className="flex items-center gap-2 text-[9px] font-bold tracking-[0.13em] text-[#777]">
              <SlidersHorizontal size={14} />
              <span>PRICE</span>

              <select
                value={priceRange}
                onChange={(event) => setPriceRange(event.target.value)}
                className="max-w-[160px] bg-transparent py-3 text-[10px] text-black outline-none"
              >
                <option value="all">All prices</option>
                <option value="under1500">Under ₹1,500</option>
                <option value="1500to1700">₹1,500 – ₹1,700</option>
                <option value="above1700">Above ₹1,700</option>
              </select>
            </label>

            {/* Sorting */}
            <label className="flex items-center gap-2 text-[9px] font-bold tracking-[0.13em] text-[#777]">
              <span>SORT BY</span>

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="bg-transparent py-3 text-[10px] text-black outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>

        {/* Result Count */}
        <div className="mb-6 mt-7 flex items-center justify-between">
          <p className="text-[10px] tracking-[0.16em] text-[#888]">
            {visibleProducts.length} PRODUCTS
          </p>

          {(category !== 'ALL' || priceRange !== 'all' || search) && (
            <button
              type="button"
              onClick={() => {
                setCategory('ALL')
                setPriceRange('all')
                setSearch('')
              }}
              className="text-[9px] font-bold tracking-[0.15em] underline underline-offset-4"
            >
              CLEAR FILTERS
            </button>
          )}
        </div>

        {/* Product Grid */}
        {visibleProducts.length ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">

            {visibleProducts.map((product) => {
              const isWishlisted = wishlist.includes(product.id)

              return (
                <article key={product.id} className="group">

                  <div className="relative overflow-hidden bg-[#f2f1ee]">

                    <Link
                      to={`/product/${product.slug}`}
                      className="block aspect-[3/4] overflow-hidden"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    </Link>

                    {product.tag && (
                      <span className="absolute left-2 top-2 bg-white px-2 py-1 text-[8px] font-bold tracking-[0.13em] sm:left-4 sm:top-4 sm:px-3 sm:py-2 sm:text-[9px]">
                        {product.tag}
                      </span>
                    )}

                    {/* Wishlist */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={
                        isWishlisted
                          ? 'Remove from wishlist'
                          : 'Add to wishlist'
                      }
                      className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 sm:right-4 sm:top-4 sm:h-10 sm:w-10"
                    >
                      <Heart
                        size={17}
                        className={isWishlisted ? 'fill-black' : ''}
                      />
                    </button>

                    {/* Desktop Add to Bag */}
                    <button
                      type="button"
                      onClick={() => setCart?.((count) => count + 1)}
                      className="absolute bottom-0 left-0 hidden w-full translate-y-full items-center justify-center bg-black py-4 text-[9px] font-bold tracking-[0.18em] text-white transition duration-300 group-hover:translate-y-0 sm:flex"
                    >
                      ADD TO BAG
                    </button>
                  </div>

                  <div className="pt-4">
                    <p className="mb-2 text-[8px] tracking-[0.16em] text-[#999] sm:text-[9px]">
                      {product.category}
                    </p>

                    <Link
                      to={`/product/${product.slug}`}
                      className="text-xs font-semibold hover:underline sm:text-sm"
                    >
                      {product.name}
                    </Link>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold">
                        {formatPrice(product.price)}
                      </p>

                      <p className="text-[9px] text-[#999]">
                        {product.color}
                      </p>
                    </div>

                    {/* Mobile Add to Bag */}
                    <button
                      type="button"
                      onClick={() => setCart?.((count) => count + 1)}
                      className="mt-3 w-full border border-black/20 py-2.5 text-[9px] font-bold tracking-[0.12em] transition hover:bg-black hover:text-white sm:hidden"
                    >
                      ADD TO BAG
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="font-serif text-3xl italic">Nothing found.</p>

            <p className="mt-3 text-xs text-[#888]">
              Try another search or clear your filters.
            </p>

            <button
              type="button"
              onClick={() => {
                setCategory('ALL')
                setPriceRange('all')
                setSearch('')
              }}
              className="mt-6 border-b border-black pb-2 text-[9px] font-bold tracking-[0.15em]"
            >
              RESET SHOP
            </button>
          </div>
        )}
      </section>
    </main>
  )
}