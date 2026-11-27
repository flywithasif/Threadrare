import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Search,
  SlidersHorizontal,
  X,
  ChevronDown,
} from "lucide-react";
import { products } from "../../data/products";

const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN")}`;

export default function CategoryPage({
  title,
  eyebrow,
  description,
  filter,
  wishlist = [],
  setWishlist,
  setCart,
}) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(null);
  const [brand, setBrand] = useState("all");
  const [rating, setRating] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const collectionProducts = useMemo(
    () => products.filter((product) => !filter || filter(product)),
    [filter]
  );

  const brands = useMemo(
    () => [
      ...new Set(
        collectionProducts
          .map((product) => product.brand)
          .filter(Boolean)
      ),
    ].sort(),
    [collectionProducts]
  );

  const hasRatingData = collectionProducts.some(
    (product) => typeof product.rating === "number"
  );

  const hasStockData = collectionProducts.some(
    (product) =>
      typeof product.inStock === "boolean" ||
      typeof product.stock === "number"
  );

  const priceLimit = Math.max(
    2000,
    ...collectionProducts.map((product) => Number(product.price) || 0)
  );

  const visibleProducts = useMemo(() => {
    let result = [...collectionProducts];

    const query = search.trim().toLowerCase();

    if (query) {
      result = result.filter((product) =>
        [
          product.name,
          product.category,
          product.color,
          product.brand,
          product.description,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query)
      );
    }

    if (maxPrice !== null && maxPrice < priceLimit) {
      result = result.filter(
        (product) => Number(product.price) <= maxPrice
      );
    }

    if (brand !== "all") {
      result = result.filter((product) => product.brand === brand);
    }

    if (rating !== "all") {
      result = result.filter(
        (product) => Number(product.rating) >= Number(rating)
      );
    }

    if (inStockOnly) {
      result = result.filter(
        (product) =>
          product.inStock === true ||
          (typeof product.stock === "number" && product.stock > 0)
      );
    }

    if (sort === "newest") {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime() ||
          Number(b.id) - Number(a.id)
      );
    }

    if (sort === "price-low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "price-high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [
    collectionProducts,
    search,
    maxPrice,
    priceLimit,
    brand,
    rating,
    inStockOnly,
    sort,
  ]);

  const clearFilters = () => {
    setSearch("");
    setSort("featured");
    setMaxPrice(null);
    setBrand("all");
    setRating("all");
    setInStockOnly(false);
  };

  const toggleWishlist = (id) => {
    setWishlist?.((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const filtersActive =
    search.trim() !== "" ||
    maxPrice !== null ||
    brand !== "all" ||
    rating !== "all" ||
    inStockOnly;

  const filterPanel = (
    <div className="rounded-[20px] border border-[#e9e7e2] bg-white p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SlidersHorizontal size={18} strokeWidth={1.6} />
          <h2 className="text-[14px] font-semibold tracking-[-0.02em]">
            Refine By
          </h2>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          className="text-[11px] font-medium tracking-[0.04em] text-[#9b8061] transition-colors hover:text-[#25231f]"
        >
          CLEAR ALL
        </button>
      </div>

      {/* Price */}
      <div className="mt-9 border-b border-[#eeece8] pb-7">
        <div className="mb-6 flex items-center justify-between gap-3">
          <h3 className="text-[12px] font-semibold">Price Range</h3>
          <span className="text-[12px] font-semibold text-[#9b8061]">
            {maxPrice === null || maxPrice >= priceLimit
              ? `${formatPrice(priceLimit)}+`
              : formatPrice(maxPrice)}
          </span>
        </div>

        <input
          type="range"
          min="100"
          max={priceLimit}
          step="50"
          value={maxPrice ?? priceLimit}
          onChange={(event) => setMaxPrice(Number(event.target.value))}
          aria-label="Maximum product price"
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#9b8061]"
          style={{
            background: `linear-gradient(to right, #9b8061 0%, #9b8061 ${((maxPrice ?? priceLimit) / priceLimit) * 100}%, #e8e5df ${((maxPrice ?? priceLimit) / priceLimit) * 100}%, #e8e5df 100%)`,
          }}
        />

        <div className="mt-4 flex justify-between text-[10px] text-[#929087]">
          <span>₹100</span>
          <span>{formatPrice(priceLimit)}+</span>
        </div>
      </div>

      {/* Brand - shown when real brand data exists */}
      {brands.length > 0 && (
        <div className="border-b border-[#eeece8] py-7">
          <h3 className="mb-4 text-[12px] font-semibold">Brand</h3>

          <div className="relative">
            <select
              value={brand}
              onChange={(event) => setBrand(event.target.value)}
              className="w-full appearance-none rounded-xl border border-[#e5e2dc] bg-white px-4 py-3 pr-10 text-[12px] outline-none transition focus:border-[#a58b69]"
            >
              <option value="all">All Brands</option>
              {brands.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#777]"
            />
          </div>
        </div>
      )}

      {/* Rating - shown when actual rating data exists */}
      {hasRatingData && (
        <div className="border-b border-[#eeece8] py-7">
          <h3 className="mb-5 text-[12px] font-semibold">
            Customer Rating
          </h3>

          <div className="space-y-4">
            {[
              { value: "4", label: "4+" },
              { value: "3", label: "3+" },
              { value: "2", label: "2+" },
              { value: "all", label: "All ratings" },
            ].map((item) => (
              <label
                key={item.value}
                className="flex cursor-pointer items-center gap-3 text-[12px] text-[#555]"
              >
                <input
                  type="radio"
                  name="customer-rating"
                  checked={rating === item.value}
                  onChange={() => setRating(item.value)}
                  className="h-[17px] w-[17px] accent-[#9b8061]"
                />
                <span>{item.label}</span>
                {item.value !== "all" && (
                  <span className="text-[#e8a33c]">★</span>
                )}
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Stock - shown when actual stock data exists */}
      {hasStockData && (
        <div className="pt-7">
          <label className="flex cursor-pointer items-center gap-3 text-[12px] text-[#555]">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(event) => setInStockOnly(event.target.checked)}
              className="h-[17px] w-[17px] rounded accent-[#9b8061]"
            />
            In stock only
          </label>
        </div>
      )}
    </div>
  );

  return (
    <main className="min-h-screen bg-white text-[#171717]">
      
      {/* THREADRARE LUXURY COLLECTION HERO */}
      <section className="relative isolate overflow-hidden bg-[#f3f1ec] px-5 py-9 sm:px-10 sm:py-12 lg:px-16 lg:py-[58px]">
        <div className="pointer-events-none absolute -right-28 -top-40 -z-10 h-[600px] w-[600px] rounded-full border border-[#aa9272]/20" />
        <div className="pointer-events-none absolute -right-12 -top-24 -z-10 h-[430px] w-[430px] rounded-full border border-[#aa9272]/20" />

        <div className="mx-auto max-w-[1600px]">
          <div className="mb-9 flex items-center justify-between gap-4 sm:mb-12">
            <div className="flex items-center gap-3">
              <span className="h-px w-9 bg-[#9b8061]" />
              <span className="text-[9px] font-bold tracking-[0.3em] text-[#927655]">
                {eyebrow}
              </span>
            </div>

            <Link
              to="/"
              className="text-[9px] tracking-[0.2em] text-[#89847b] transition-colors hover:text-[#9b8061]"
            >
              THREADRARE <span className="mx-2 text-[#b29a7b]">/</span> HOME
            </Link>
          </div>

          <div className="grid items-center gap-9 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14">
            <div className="relative z-10 min-w-0">
              <p className="mb-5 text-[9px] font-medium tracking-[0.22em] text-[#928879]">
                AN EXPRESSION OF EVERYDAY STYLE
              </p>

              <h1 className="max-w-[1050px] text-[clamp(48px,8.5vw,116px)] font-medium leading-[0.88] tracking-[-0.085em] text-[#211f1c]">
                {title}
                <span className="font-serif font-normal italic text-[#a58b69]">.</span>
              </h1>

              <div className="mt-8 flex max-w-[760px] flex-col gap-5 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-[510px] text-[13px] leading-[1.9] text-[#77736c] sm:text-[14px]">
                  {description}
                </p>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="h-px w-8 bg-[#a58b69]" />
                  <span className="text-[8px] font-semibold tracking-[0.22em] text-[#8e806d]">
                    THE THREADRARE EDIT
                  </span>
                </div>
              </div>

              <div className="mt-9 flex items-center gap-4 sm:mt-12">
                <span className="h-px w-12 bg-[#c8b9a5]" />
                <span className="text-[8px] tracking-[0.24em] text-[#928879]">
                  MADE FOR YOUR OWN WAY
                </span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[490px] lg:ml-auto">
              <div className="relative aspect-[1.12/1] overflow-hidden border border-[#d1c8bb] bg-[#e9e5dc]">
                <div className="absolute inset-4 border border-[#c8b9a5]/70" />

                <div className="absolute -right-14 -top-20 h-[310px] w-[310px] rounded-full border border-[#a58b69]/30" />
                <div className="absolute -right-1 -top-7 h-[220px] w-[220px] rounded-full border border-[#a58b69]/30" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="select-none font-serif text-[clamp(150px,22vw,260px)] leading-none tracking-[-0.12em] text-[#b19a7a]/65">
                    TR
                  </span>
                </div>

                <div className="absolute left-8 top-8 flex items-center gap-3">
                  <span className="h-px w-6 bg-[#9b8061]" />
                  <span className="text-[8px] font-bold tracking-[0.25em] text-[#927655]">
                    THREADRARE
                  </span>
                </div>

                <div className="absolute bottom-8 left-8 right-8">
                  <div className="mb-4 flex items-end justify-between">
                    <span className="font-serif text-[32px] italic leading-none text-[#9b8061]">
                      The art
                    </span>
                    <span className="text-[8px] tracking-[0.2em] text-[#898176]">
                      EST. TR.
                    </span>
                  </div>

                  <div className="h-px w-full bg-[#c4b8a8]" />

                  <p className="mt-4 text-[8px] font-semibold tracking-[0.25em] text-[#81786c]">
                    DISTINCT BY DESIGN
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-1">
                <span className="text-[8px] tracking-[0.2em] text-[#999084]">
                  A THREADRARE PERSPECTIVE
                </span>
                <span className="font-serif text-[15px] italic text-[#a58b69]">
                  TR.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Search and sorting toolbar */}
      <section className="border-b border-[#eeece8] bg-white px-5 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <label className="flex min-w-0 max-w-[390px] flex-1 items-center gap-3 rounded-full border border-[#e4e2de] px-5 py-3.5 transition focus-within:border-[#a58b69]">
              <Search size={19} className="shrink-0 text-[#969da9]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search this collection..."
                className="w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:text-[#9299a5]"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </label>

            <span className="shrink-0 text-[12px] text-[#8a8d95]">
              {visibleProducts.length} results
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full border border-[#e5e2dc] px-4 py-3 text-[11px] font-medium lg:hidden"
            >
              <SlidersHorizontal size={15} />
              FILTER
            </button>

            <label className="flex items-center gap-3 text-[12px] text-[#777]">
              <span className="hidden sm:inline">Sort by</span>
              <span className="relative">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="min-w-[165px] appearance-none rounded-full border border-[#e4e2de] bg-white px-5 py-3.5 pr-11 text-[12px] font-semibold text-[#25231f] outline-none focus:border-[#a58b69]"
                >
                  <option value="featured">Featured</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                />
              </span>
            </label>
          </div>
        </div>
      </section>

      {/* Collection body */}
      <section className="mx-auto max-w-[1700px] px-5 py-8 sm:px-10 lg:px-14 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
          {/* Desktop filters */}
          <aside className="hidden lg:block">
            <div className="sticky top-6">{filterPanel}</div>
          </aside>

          {/* Product area */}
          <div className="min-w-0">
            <div className="mb-6 flex items-center justify-between gap-3">
              <p className="text-[10px] font-semibold tracking-[0.14em] text-[#888]">
                SHOWING {visibleProducts.length} OF {collectionProducts.length} PRODUCTS
              </p>

              {filtersActive && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-[10px] font-semibold tracking-[0.12em] text-[#a16f4d] underline underline-offset-4"
                >
                  CLEAR FILTERS
                </button>
              )}
            </div>

            {visibleProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 sm:gap-y-12 xl:grid-cols-3 2xl:grid-cols-4">
                {visibleProducts.map((product) => {
                  const isWishlisted = wishlist.includes(product.id);

                  return (
                    <article key={product.id} className="group min-w-0">
                      <div className="relative overflow-hidden bg-[#f2f1ee]">
                        <Link
                          to={`/product/${product.slug}`}
                          className="block aspect-[3/4] overflow-hidden"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.045]"
                          />
                        </Link>

                        {product.tag && (
                          <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[8px] font-bold tracking-[0.13em]">
                            {product.tag}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          aria-label={
                            isWishlisted
                              ? "Remove from wishlist"
                              : "Add to wishlist"
                          }
                          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white transition hover:bg-[#24231f] hover:text-white"
                        >
                          <Heart
                            size={17}
                            className={isWishlisted ? "fill-current" : ""}
                          />
                        </button>
                      </div>

                      <div className="pt-4">
                        <p className="mb-2 text-[9px] tracking-[0.14em] text-[#999]">
                          {product.category}
                        </p>

                        <Link
                          to={`/product/${product.slug}`}
                          className="text-[11px] font-semibold transition-colors hover:text-[#9b8061] sm:text-sm"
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

                        <button
                          type="button"
                          onClick={() => setCart?.((count) => count + 1)}
                          className="mt-4 flex w-full items-center justify-center gap-2 border border-black/20 py-3 text-[9px] font-bold tracking-[0.14em] transition hover:bg-black hover:text-white"
                        >
                          <ShoppingBag size={14} />
                          ADD TO BAG
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="flex min-h-[340px] flex-col items-center justify-center px-5 py-16 text-center">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#f5f3ef]">
                  <Search size={21} className="text-[#9b8061]" />
                </div>

                <p className="font-serif text-3xl italic text-[#292722]">
                  {collectionProducts.length === 0
                    ? "A collection in the making."
                    : "No matches found."}
                </p>

                <p className="mt-4 max-w-md text-[12px] leading-7 text-[#888]">
                  {collectionProducts.length === 0
                    ? "Products will appear here once they are assigned to this collection with the appropriate product details."
                    : "Try adjusting your search or filters to discover more from this collection."}
                </p>

                {(filtersActive || sort !== "featured") && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-7 border-b border-black pb-2 text-[9px] font-bold tracking-[0.17em]"
                  >
                    CLEAR ALL FILTERS
                  </button>
                )}

                {collectionProducts.length === 0 && (
                  <Link
                    to="/shop"
                    className="mt-7 border-b border-black pb-2 text-[9px] font-bold tracking-[0.17em]"
                  >
                    EXPLORE ALL PRODUCTS
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFiltersOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/40"
          />

          <aside className="absolute bottom-0 right-0 top-0 flex w-[min(88%,380px)] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#eeece8] px-6 py-5">
              <h2 className="text-sm font-semibold">Filters</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f4f2ee]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {filterPanel}
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#eeece8] p-5">
              <button
                type="button"
                onClick={clearFilters}
                className="border border-[#24231f] py-4 text-[10px] font-bold tracking-[0.13em]"
              >
                CLEAR ALL
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="bg-[#24231f] py-4 text-[10px] font-bold tracking-[0.13em] text-white"
              >
                SHOW {visibleProducts.length} RESULTS
              </button>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}




