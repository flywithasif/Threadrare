import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Heart,
  Plus,
  Check,
  Camera,
  MoveUpRight,
} from 'lucide-react'

const products = [
  {
    id: 1,
    name: 'The Essential Tee',
    category: 'EVERYDAY COLLECTION',
    price: 1299,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000&q=90',
    tag: 'BESTSELLER',
    color: 'Off White',
    slug: 'the-essential-tee',
  },
  {
    id: 2,
    name: 'Oversized Form Tee',
    category: 'OVERSIZED COLLECTION',
    price: 1599,
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1000&q=90',
    tag: 'NEW ARRIVAL',
    color: 'Black',
    slug: 'oversized-form-tee',
  },
  {
    id: 3,
    name: 'Classic Heavyweight Tee',
    category: 'CORE COLLECTION',
    price: 1499,
    image: 'https://images.unsplash.com/photo-1527719327859-c6ce80353573?w=1000&q=90',
    tag: '',
    color: 'Grey',
    slug: 'classic-heavyweight-tee',
  },
  {
    id: 4,
    name: 'The Graphic Statement',
    category: 'GRAPHIC COLLECTION',
    price: 1799,
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000&q=90',
    tag: 'LIMITED EDITION',
    color: 'White',
    slug: 'the-graphic-statement',
  },
]

const collections = [
  {
    number: '01',
    name: 'THE ESSENTIALS',
    subtitle: 'The pieces you come back to.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&q=90',
    path: '/shop',
  },
  {
    number: '02',
    name: 'OVERSIZED FITS',
    subtitle: 'More room. More expression.',
    image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1200&q=90',
    path: '/collections/men',
  },
  {
    number: '03',
    name: 'GRAPHIC STORIES',
    subtitle: 'Let what you wear speak.',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&q=90',
    path: '/collections/printed',
  },
]

const values = [
  {
    number: '01',
    title: 'THOUGHTFUL DESIGN',
    description: 'Every detail has a purpose. Nothing is there by accident.',
  },
  {
    number: '02',
    title: 'COMFORT FIRST',
    description: 'Made to move with you, wherever your day takes you.',
  },
  {
    number: '03',
    title: 'TIMELESS BY NATURE',
    description: 'Personal style should outlast the next big trend.',
  },
  {
    number: '04',
    title: 'QUALITY OVER QUANTITY',
    description: 'Fewer, better pieces. A wardrobe with intention.',
  },
]


const categoryShowcases = [
  {
    id: 'men-tshirts',
    number: '01',
    eyebrow: 'THE MENSWEAR EDIT',
    title: 'Everyday,',
    accent: 'redefined.',
    description: 'Discover considered fits, versatile essentials and everyday silhouettes designed to make getting dressed feel effortless.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1500&q=90',
    alt: 'Contemporary menswear fashion editorial',
    cta: 'EXPLORE MEN',
    path: '/collections/men',
    note: 'A wardrobe built around your own rhythm.',
  },
  {
    id: 'women-tshirts',
    number: '02',
    eyebrow: 'THE WOMENSWEAR EDIT',
    title: 'Own your',
    accent: 'everyday.',
    description: 'Explore effortless everyday styles, expressive silhouettes and versatile T-shirts made to complement your individuality.',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1500&q=90',
    alt: 'Contemporary womenswear fashion editorial',
    cta: 'EXPLORE WOMEN',
    path: '/collections/women',
    note: 'Personal style. No permission needed.',
  },
  {
    id: 'printed-tshirts',
    number: '03',
    eyebrow: 'GRAPHIC EXPRESSION',
    title: 'Wear your',
    accent: 'point of view.',
    description: 'For the ones who see clothing as a canvas. Discover graphic-led styles and statement-making printed T-shirts.',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1500&q=90',
    alt: 'Graphic streetwear fashion editorial',
    cta: 'EXPLORE PRINTS',
    path: '/collections/printed',
    note: 'Expression, beyond the ordinary.',
  },
  {
    id: 'trending',
    number: '05',
    eyebrow: 'THE CURRENT EDIT',
    title: 'On the',
    accent: 'radar.',
    description: 'Explore the styles getting attention. A considered edit of standout looks and pieces worth discovering.',
    image: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1500&q=90',
    alt: 'Contemporary fashion trend editorial',
    cta: 'EXPLORE TRENDING',
    path: '/collections/trending',
    note: 'A fresh perspective on personal style.',
  },
  {
    id: 'custom-printed',
    number: '06',
    eyebrow: 'MADE TO BE YOURS',
    title: 'Your idea.',
    accent: 'Your design.',
    description: 'Bring your creative vision to life with custom printed T-shirts. Explore a more personal way to wear what matters to you.',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1500&q=90',
    alt: 'Minimal custom T-shirt fashion editorial',
    cta: 'EXPLORE CUSTOM',
    path: '/collections/custom-printed',
    note: 'Make room for something original.',
  },
  {
    id: 'bulk-printed',
    number: '07',
    eyebrow: 'MADE FOR YOUR TEAM',
    title: 'Ideas in',
    accent: 'every size.',
    description: 'Explore bulk printed T-shirt options for teams, events, businesses and creative projects.',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=1500&q=90',
    alt: 'Apparel collection in a fashion studio',
    cta: 'EXPLORE BULK ORDERS',
    path: '/collections/bulk-printed',
    note: 'One idea. A whole lot of possibilities.',
  },
]

function CategoryShowcase({ item, index }) {
  const reversed = index % 2 === 1

  return (
    <Link
      id={item.id}
      to={item.path}
      aria-label={`${item.cta}: ${item.title} ${item.accent}`}
      className="group block cursor-pointer scroll-mt-44 bg-[#faf9f6] px-5 py-10 sm:px-10 sm:py-14 lg:px-16 lg:py-16 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9b8061]"
    >
      <div className={`mx-auto grid max-w-[1600px] overflow-hidden bg-[#efeee9] lg:grid-cols-2 ${reversed ? 'lg:grid-flow-dense' : ''}`}>
        <div className={`relative min-h-[380px] overflow-hidden sm:min-h-[520px] lg:min-h-[650px] ${reversed ? 'lg:col-start-2' : ''}`}>
          <img
            src={item.image}
            alt={item.alt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <span className="absolute bottom-6 left-6 text-[9px] font-semibold tracking-[0.24em] text-white/85 sm:bottom-9 sm:left-9">
            THREADRARE / {item.number}
          </span>
        </div>

        <div className={`flex flex-col justify-center px-7 py-14 sm:px-12 sm:py-20 lg:px-16 xl:px-24 ${reversed ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
          <p className="mb-7 flex items-center gap-3 text-[9px] font-bold tracking-[0.26em] text-[#9b8061]">
            <span className="h-px w-7 bg-[#9b8061]" />
            {item.eyebrow}
          </p>

          <h2 className="text-[48px] font-medium leading-[0.98] tracking-[-0.07em] sm:text-[66px] lg:text-[76px]">
            {item.title}
            <br />
            <span className="font-serif font-normal italic text-[#9b8061]">
              {item.accent}
            </span>
          </h2>

          <p className="mt-8 max-w-[430px] text-[13px] leading-8 text-[#77746e] sm:text-sm">
            {item.description}
          </p>

          <p className="mt-7 border-l border-[#b8a184] pl-4 text-[10px] italic tracking-[0.05em] text-[#89867f]">
            {item.note}
          </p>

          <span className="mt-10 flex w-fit items-center gap-5 border-b border-[#25231f]/50 pb-3 text-[9px] font-bold tracking-[0.2em] transition-all duration-300 group-hover:gap-8 group-hover:border-[#9b8061]">
            {item.cta}
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </Link>
  )
}
function Home({ wishlist = [], setWishlist = () => {}, setCart = () => {} }) {
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  useEffect(() => {
    if (!location.hash) return

    const sectionId = decodeURIComponent(location.hash.slice(1))

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    })

    return () => window.cancelAnimationFrame(frame)
  }, [location.pathname, location.hash])


  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    )
  }

  const addToBag = () => {
    setCart((count) => count + 1)
  }

  const subscribe = (event) => {
    event.preventDefault()
    if (email.trim()) setSubscribed(true)
  }

  return (
    <main className="overflow-hidden bg-[#faf9f6] text-[#191916]">

      {/* HERO CAMPAIGN */}
      <section className="relative min-h-[660px] overflow-hidden bg-[#33312e] sm:min-h-[760px] lg:min-h-[820px]">
        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=2400&q=95"
          alt="THREADRARE fashion campaign"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-black/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10" />

        <div className="relative mx-auto flex min-h-[660px] max-w-[1800px] flex-col justify-end px-6 pb-16 text-white sm:min-h-[760px] sm:px-12 sm:pb-20 lg:min-h-[820px] lg:px-20 lg:pb-28">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-9 bg-[#c5a77f]" />
            <p className="text-[9px] font-semibold tracking-[0.34em] text-white/85 sm:text-[10px]">
              THE NEW WAY OF EVERYDAY
            </p>
          </div>

          <h1 className="max-w-[1050px] text-[64px] font-medium leading-[0.88] tracking-[-0.075em] sm:text-[90px] lg:text-[132px]">
            DRESS
            <br />
            <span className="font-serif font-normal italic">like</span> YOU.
          </h1>

          <div className="mt-9 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[350px] text-[13px] leading-7 text-white/75 sm:text-sm">
              Not made to follow. Made to feel like you.
              Discover everyday essentials with a point of view.
            </p>

            <Link
              to="/shop"
              className="group flex w-fit items-center gap-8 border-b border-white/60 pb-4 text-[10px] font-semibold tracking-[0.22em] transition-all hover:border-white"
            >
              DISCOVER THE COLLECTION
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/60 transition-all group-hover:bg-white group-hover:text-black">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>
        </div>

        <div className="absolute right-8 top-1/2 hidden -translate-y-1/2 rotate-90 text-[9px] tracking-[0.35em] text-white/65 lg:block">
          THREADRARE — EST. IN STYLE
        </div>

        <div className="absolute bottom-7 right-8 hidden items-center gap-3 text-[9px] tracking-[0.2em] text-white/70 sm:flex">
          SCROLL TO EXPLORE
          <span className="h-px w-10 bg-white/50" />
        </div>
      </section>

      {/* BRAND INTRO */}
      <section className="mx-auto grid max-w-[1600px] gap-7 px-6 py-10 sm:px-12 sm:py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:px-20 lg:py-12">
        <div>
          <p className="mb-7 flex items-center gap-3 text-[9px] font-bold tracking-[0.3em] text-[#9b8061]">
            <span className="h-px w-7 bg-[#9b8061]" />
            A THREADRARE PERSPECTIVE
          </p>
          <h2 className="max-w-[850px] text-[43px] font-medium leading-[1.05] tracking-[-0.065em] sm:text-[66px] lg:text-[82px]">
            Style is not about
            <br />
            <span className="font-serif font-normal italic text-[#9b8061]">
              being noticed.
            </span>
            <br />
            It's about being you.
          </h2>
        </div>

        <div className="max-w-[410px] lg:ml-auto lg:pb-2">
          <p className="text-[13px] leading-8 text-[#77746e] sm:text-sm">
            We believe the best things in your wardrobe are the ones that
            feel unmistakably yours. Thoughtful silhouettes, considered
            details and everyday pieces designed to become part of your story.
          </p>
          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-4 border-b border-[#25231f] pb-3 text-[9px] font-bold tracking-[0.2em] transition-all hover:gap-7"
          >
            OUR PHILOSOPHY <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="bg-[#efeee9] px-5 py-12 sm:px-10 sm:py-10 lg:px-16 lg:py-10">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 sm:flex-row sm:items-end">
            <div>
              <p className="mb-4 text-[9px] font-bold tracking-[0.28em] text-[#9b8061]">
                FIND YOUR EXPRESSION
              </p>
              <h2 className="text-[38px] font-medium tracking-[-0.06em] sm:text-[58px]">
                The collections<span className="font-serif italic text-[#9b8061]">.</span>
              </h2>
            </div>
            <Link
              to="/shop"
              className="flex w-fit items-center gap-3 border-b border-black/40 pb-2 text-[9px] font-bold tracking-[0.18em]"
            >
              EXPLORE ALL <ArrowUpRight size={15} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((item) => (
              <Link
                to={item.path}
                key={item.number}
                className="group relative block overflow-hidden bg-[#dedbd4]"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.06]"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white sm:p-8">
                  <div>
                    <p className="mb-3 text-[9px] tracking-[0.22em] text-white/65">
                      {item.number} / COLLECTION
                    </p>
                    <h3 className="text-[23px] font-semibold tracking-[-0.04em] sm:text-[27px]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-xs text-white/75">{item.subtitle}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/60 transition-all duration-300 group-hover:bg-white group-hover:text-black">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>


      {/* CATEGORY EDITORIAL: MEN, WOMEN AND PRINTED */}
      {categoryShowcases.slice(0, 3).map((item, index) => (
        <CategoryShowcase key={item.id} item={item} index={index} />
      ))}

      {/* NEW ARRIVALS */}
      <section id="new-arrivals" className="scroll-mt-44 mx-auto max-w-[1700px] px-5 py-12 sm:px-10 sm:py-10 lg:px-16">
        <div className="mb-12 flex items-end justify-between sm:mb-16">
          <div>
            <p className="mb-4 text-[9px] font-bold tracking-[0.28em] text-[#9b8061]">
              FRESH FROM THE STUDIO
            </p>
            <h2 className="text-[38px] font-medium tracking-[-0.06em] sm:text-[58px]">
              The latest edit<span className="font-serif italic text-[#9b8061]">.</span>
            </h2>
            <p className="mt-3 text-xs text-[#89867f]">
              Pieces worth making room for.
            </p>
          </div>
          <Link
            to="/collections/new-arrivals"
            className="hidden items-center gap-3 border-b border-black/40 pb-2 text-[9px] font-bold tracking-[0.18em] sm:flex"
          >
            VIEW ALL <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {products.map((product, index) => (
            <article key={product.id} className="group min-w-0">
              <div className="relative overflow-hidden bg-[#efeee9]">
                <Link
                  to={`/product/${product.slug}`}
                  className="block aspect-[3/4] overflow-hidden"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.055]"
                  />
                </Link>

                {product.tag && (
                  <span className="absolute left-2 top-2 bg-[#faf9f6] px-2.5 py-2 text-[7px] font-bold tracking-[0.16em] sm:left-4 sm:top-4 sm:text-[8px]">
                    {product.tag}
                  </span>
                )}

                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Toggle wishlist"
                  className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-[#faf9f6]/95 transition-transform hover:scale-110 sm:right-4 sm:top-4 sm:h-10 sm:w-10"
                >
                  <Heart
                    size={16}
                    strokeWidth={1.5}
                    className={wishlist.includes(product.id) ? 'fill-[#9b8061] text-[#9b8061]' : ''}
                  />
                </button>

                <button
                  onClick={addToBag}
                  className="absolute bottom-0 left-0 hidden w-full translate-y-full items-center justify-center gap-2 bg-[#191916] py-4 text-[9px] font-bold tracking-[0.2em] text-white transition-transform duration-300 group-hover:translate-y-0 sm:flex"
                >
                  <Plus size={14} /> ADD TO BAG
                </button>
              </div>

              <div className="pt-4 sm:pt-5">
                <p className="mb-2 text-[7px] font-medium tracking-[0.17em] text-[#9b8061] sm:text-[8px]">
                  {product.category}
                </p>
                <Link to={`/product/${product.slug}`}>
                  <h3 className="text-[11px] font-semibold tracking-[-0.01em] transition-colors hover:text-[#9b8061] sm:text-sm">
                    {product.name}
                  </h3>
                </Link>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <p className="text-[11px] font-semibold sm:text-xs">
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>
                  <p className="text-[9px] text-[#929087]">{product.color}</p>
                </div>
                <button
                  onClick={addToBag}
                  className="mt-4 w-full border border-[#191916]/25 py-3 text-[8px] font-bold tracking-[0.15em] transition-colors hover:bg-[#191916] hover:text-white sm:hidden"
                >
                  ADD TO BAG
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center sm:hidden">
          <Link
            to="/collections/new-arrivals"
            className="inline-flex items-center gap-3 border-b border-black pb-3 text-[9px] font-bold tracking-[0.2em]"
          >
            EXPLORE ALL ARRIVALS <ArrowRight size={15} />
          </Link>
        </div>
      </section>


      {/* CATEGORY EDITORIAL: TRENDING, CUSTOM AND BULK */}
      {categoryShowcases.slice(3).map((item, index) => (
        <CategoryShowcase key={item.id} item={item} index={index + 3} />
      ))}

      {/* EDITORIAL BRAND STORY */}
      <section className="grid bg-[#e8e5de] lg:grid-cols-2">
        <div className="relative min-h-[440px] overflow-hidden sm:min-h-[600px] lg:min-h-[760px]">
          <img
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1500&q=90"
            alt="THREADRARE editorial collection"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-7 py-12 sm:px-14 sm:py-10 lg:px-20 xl:px-28">
          <p className="mb-7 text-[9px] font-bold tracking-[0.28em] text-[#9b8061]">
            NOT HERE TO BLEND IN
          </p>
          <h2 className="text-[54px] font-medium leading-[0.96] tracking-[-0.07em] sm:text-[76px] lg:text-[88px]">
            Less noise.
            <br />
            <span className="font-serif font-normal italic text-[#9b8061]">
              More
            </span>
            <br />
            character.
          </h2>
          <p className="mt-8 max-w-[390px] text-[13px] leading-8 text-[#706e68]">
            THREADRARE is built around a simple idea: your clothes should
            feel like an extension of who you are. No unnecessary noise.
            Just considered pieces, made for everyday life.
          </p>
          <Link
            to="/about"
            className="mt-10 flex w-fit items-center gap-5 border-b border-black pb-3 text-[9px] font-bold tracking-[0.2em] transition-all hover:gap-8"
          >
            DISCOVER OUR STORY <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      
      {/* THE THREADRARE PROMISE */}
      <section className="bg-[#faf9f6] px-6 py-12 sm:px-10 sm:py-14 lg:px-16">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-14">
            <p className="mb-5 flex items-center gap-3 text-[9px] font-bold tracking-[0.3em] text-[#9b8061]">
              <span className="h-px w-8 bg-[#9b8061]" />
              THE THREADRARE PROMISE
              <span className="h-px w-8 bg-[#9b8061]" />
            </p>
            <h2 className="text-[38px] font-medium tracking-[-0.06em] sm:text-[52px]">
              Why shop with us<span className="font-serif italic text-[#9b8061]">?</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8">
            {[
              {
                title: 'Quality Products',
                description: 'Thoughtfully selected essentials',
                icon: <><path d="M12 3.5l2.3 1.2 2.6-.1 1.2 2.3 2.2 1.4-.4 2.6.8 2.5-1.8 1.9-.7 2.5-2.6.5L12 21l-2.3-1.2-2.6.1-1.2-2.3-2.2-1.4.4-2.6-.8-2.5 1.8-1.9.7-2.5 2.6-.5L12 3.5z"/><path d="m8.5 12.2 2.2 2.2 4.8-4.8"/></>
              },
              {
                title: 'Secure Shopping',
                description: 'A safe shopping experience',
                icon: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/></>
              },
              {
                title: 'Easy Returns',
                description: 'Shopping with peace of mind',
                icon: <><path d="M3 12a9 9 0 0 1 15.4-6.4L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.4 6.4L3 16"/><path d="M3 21v-5h5"/></>
              },
              {
                title: 'Customer Support',
                description: 'Here whenever you need us',
                icon: <><path d="M3 14v-3a9 9 0 0 1 18 0v3"/><path d="M3 14h3a2 2 0 0 1 2 2v3H6a3 3 0 0 1-3-3z"/><path d="M21 14h-3a2 2 0 0 0-2 2v3h2a3 3 0 0 0 3-3z"/><path d="M16 21h-4"/></>
              },
              {
                title: 'Pan India Delivery',
                description: 'Delivering style across India',
                icon: <><path d="M3 7h11v12H3z"/><path d="M14 11h4l3 4v4h-7z"/><circle cx="7.5" cy="19" r="2"/><circle cx="17.5" cy="19" r="2"/></>
              }
            ].map((item) => (
              <div key={item.title} className="group flex flex-col items-center text-center">
                <div className="mb-5 flex h-[76px] w-[76px] items-center justify-center rounded-[23px] bg-[#f0ebe3] text-[#9b8061] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#e8dfd2]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-8 w-8"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </svg>
                </div>
                <h3 className="text-[13px] font-semibold tracking-[-0.02em] sm:text-[15px]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[210px] text-[11px] leading-6 text-[#89867f] sm:text-xs">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND VALUES */}
      <section className="mx-auto max-w-[1600px] px-6 py-12 sm:px-12 sm:py-10 lg:px-20">
        <div className="mb-14 text-center sm:mb-20">
          <p className="mb-4 text-[9px] font-bold tracking-[0.28em] text-[#9b8061]">
            THE THREADRARE STANDARD
          </p>
          <h2 className="text-[38px] font-medium tracking-[-0.06em] sm:text-[55px]">
            Details make the difference.
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-x-7 gap-y-12 lg:grid-cols-4 lg:gap-12">
          {values.map((item) => (
            <div key={item.number} className="border-t border-[#d9d6cf] pt-6">
              <p className="mb-8 text-[9px] tracking-[0.2em] text-[#9b8061]">
                {item.number} / 04
              </p>
              <h3 className="text-[10px] font-bold tracking-[0.14em] sm:text-xs">
                {item.title}
              </h3>
              <p className="mt-4 max-w-[240px] text-[11px] leading-6 text-[#89867f] sm:text-xs">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CUSTOM & BULK FEATURE */}
      <section className="relative overflow-hidden bg-[#25241f] px-6 py-12 text-white sm:px-12 sm:py-10 lg:px-20">
        <div className="absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
        <div className="absolute -right-4 -top-16 h-[290px] w-[290px] rounded-full border border-white/[0.07]" />

        <div className="relative mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-6 text-[9px] font-bold tracking-[0.28em] text-[#c2a47d]">
              MAKE IT YOURS
            </p>
            <h2 className="max-w-[700px] text-[49px] font-medium leading-[0.98] tracking-[-0.065em] sm:text-[75px]">
              Your idea.
              <br />
              <span className="font-serif font-normal italic text-[#c2a47d]">
                Your statement.
              </span>
            </h2>
          </div>

          <div className="max-w-[430px] lg:ml-auto">
            <p className="text-[13px] leading-8 text-white/60">
              Have something different in mind? Explore custom printed
              styles and bulk T-shirt options designed around your ideas.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/collections/custom-printed"
                className="flex items-center gap-4 bg-white px-6 py-4 text-[9px] font-bold tracking-[0.15em] text-black transition-colors hover:bg-[#c2a47d]"
              >
                CUSTOM PRINTED <ArrowUpRight size={15} />
              </Link>
              <Link
                to="/collections/bulk-printed"
                className="flex items-center gap-4 border border-white/35 px-6 py-4 text-[9px] font-bold tracking-[0.15em] transition-colors hover:bg-white hover:text-black"
              >
                BULK ORDERS <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* THREADRARE EXCLUSIVE NEWSLETTER */}
      <section className="relative isolate overflow-hidden bg-[#eae7df] px-5 py-14 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
        <div className="pointer-events-none absolute -right-24 -top-32 -z-10 h-[420px] w-[420px] rounded-full border border-[#b49b7c]/20" />
        <div className="pointer-events-none absolute -right-12 -top-20 -z-10 h-[320px] w-[320px] rounded-full border border-[#b49b7c]/20" />

        <div className="mx-auto grid max-w-[1450px] gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
          <div>
            <div className="mb-8 flex items-center gap-4">
              <span className="h-px w-9 bg-[#9b8061]" />
              <p className="text-[9px] font-bold tracking-[0.3em] text-[#927655]">
                A NOTE FROM THREADRARE
              </p>
            </div>

            <h2 className="max-w-[760px] text-[clamp(43px,6.3vw,88px)] font-medium leading-[0.96] tracking-[-0.075em] text-[#22211e]">
              Stay a little
              <br />
              <span className="font-serif font-normal italic text-[#a18767]">
                ahead of the
              </span>
              <br />
              ordinary.
            </h2>

            <div className="mt-8 flex items-center gap-4">
              <span className="h-px w-10 bg-[#b49b7c]" />
              <span className="text-[9px] tracking-[0.2em] text-[#827c71]">
                THE THREADRARE LETTER
              </span>
            </div>
          </div>

          <div className="relative border border-[#b8aa96]/60 bg-[#f6f4ef] p-7 sm:p-10 lg:p-12">
            <div className="absolute right-7 top-7 text-[9px] tracking-[0.2em] text-[#a18a6d]">
              EST. THREADRARE
            </div>

            <div className="mb-9 mt-8">
              <span className="mb-5 inline-block text-[9px] font-bold tracking-[0.22em] text-[#9b8061]">
                YOUR INVITATION
              </span>
              <p className="max-w-[390px] text-[13px] leading-8 text-[#77736b]">
                Be the first to know about new collections, fresh drops and
                everything happening at THREADRARE.
              </p>
            </div>

            <form onSubmit={subscribe} className="border-b border-[#28251f]/40 pb-3">
              <label
                htmlFor="threadrare-newsletter-email"
                className="mb-3 block text-[8px] font-bold tracking-[0.2em] text-[#918878]"
              >
                YOUR EMAIL ADDRESS
              </label>

              <div className="flex items-center gap-3">
                <input
                  id="threadrare-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="min-w-0 flex-1 bg-transparent py-3 text-[13px] text-[#25231f] outline-none placeholder:text-[#aaa398]"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to THREADRARE newsletter"
                  className="group flex shrink-0 items-center gap-3 bg-[#24231f] px-5 py-4 text-[9px] font-bold tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#927655] sm:px-7"
                >
                  {subscribed ? 'JOINED' : 'SUBSCRIBE'}
                  {subscribed
                    ? <Check size={15} />
                    : <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />}
                </button>
              </div>
            </form>

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-[9px] leading-5 tracking-[0.06em] text-[#999286]">
                {subscribed
                  ? 'Thank you for joining the THREADRARE community.'
                  : 'Thoughtful updates. No unnecessary noise.'}
              </p>
              <span className="shrink-0 font-serif text-[22px] italic text-[#b29a7b]">
                TR.
              </span>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-[1450px] items-center justify-between gap-4 border-t border-[#b8aa96]/50 pt-5">
          <span className="text-[8px] tracking-[0.2em] text-[#918878]">
            THREADRARE — MADE FOR YOUR OWN WAY
          </span>
          <span className="text-right text-[8px] tracking-[0.2em] text-[#918878]">
            THE ART OF EVERYDAY
          </span>
        </div>
      </section>


      {/* FOOTER */}
      <footer className="bg-[#191916] px-6 pb-8 pt-16 text-white sm:px-12 sm:pt-20 lg:px-20">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-8 border-b border-white/15 pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr]">
            <div>
              <Link
                to="/"
                className="text-[31px] font-extrabold tracking-[-0.09em]"
              >
                THREADRARE<span className="text-[#b69a77]">.</span>
              </Link>
              <p className="mt-6 max-w-[300px] text-xs leading-7 text-white/45">
                Thoughtfully made essentials. A little different, by design.
                Made for the ones who make their own rules.
              </p>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 text-[9px] font-semibold tracking-[0.18em] text-white/70 transition-colors hover:text-[#c2a47d]"
              >
                <Camera size={16} /> FOLLOW OUR JOURNEY
              </a>
            </div>

            <div>
              <h3 className="mb-7 text-[9px] font-bold tracking-[0.22em] text-[#c2a47d]">
                EXPLORE
              </h3>
              <div className="space-y-4 text-xs text-white/55">
                <Link to="/shop" className="block transition-colors hover:text-white">Shop all</Link>
                <Link to="/collections/men" className="block transition-colors hover:text-white">Men</Link>
                <Link to="/collections/women" className="block transition-colors hover:text-white">Women</Link>
                <Link to="/collections/new-arrivals" className="block transition-colors hover:text-white">New arrivals</Link>
                <Link to="/collections/trending" className="block transition-colors hover:text-white">Trending</Link>
              </div>
            </div>

            <div>
              <h3 className="mb-7 text-[9px] font-bold tracking-[0.22em] text-[#c2a47d]">
                COLLECTIONS
              </h3>
              <div className="space-y-4 text-xs text-white/55">
                <Link to="/collections/printed" className="block transition-colors hover:text-white">Printed tees</Link>
                <Link to="/collections/custom-printed" className="block transition-colors hover:text-white">Custom printed</Link>
                <Link to="/collections/bulk-printed" className="block transition-colors hover:text-white">Bulk orders</Link>
                <Link to="/about" className="block transition-colors hover:text-white">Our story</Link>
              </div>
            </div>

            <div>
              <h3 className="mb-7 text-[9px] font-bold tracking-[0.22em] text-[#c2a47d]">
                CUSTOMER CARE
              </h3>
              <div className="space-y-4 text-xs text-white/55">
                <a href="mailto:hello@threadrare.com" className="block transition-colors hover:text-white">Contact us</a>
                <Link to="/account" className="block transition-colors hover:text-white">My account</Link>
                <Link to="/cart" className="block transition-colors hover:text-white">Shopping bag</Link>
                <Link to="/about" className="block transition-colors hover:text-white">Help & information</Link>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 pt-7 text-[8px] tracking-[0.13em] text-white/35 sm:flex-row sm:items-center">
            <p>© 2026 THREADRARE. ALL RIGHTS RESERVED.</p>
            <p>DESIGNED WITH INTENTION. WORN WITH PURPOSE.</p>
            <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 transition-colors hover:text-white">
              BACK TO TOP <MoveUpRight size={12} />
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}

export default Home












