import { Link } from "react-router-dom";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Sparkles,
  Gift, Tag, ShoppingBag, Star, Clock3
} from "lucide-react";

const collections = [
  {
    number: "01",
    name: "The everyday edit",
    description: "Easy silhouettes. Effortless everyday dressing.",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000&auto=format&fit=crop&q=85",
    link: "/collections/men",
    tag: "EVERYDAY ESSENTIALS"
  },
  {
    number: "02",
    name: "The oversized edit",
    description: "More room. More character. Your own rules.",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000&auto=format&fit=crop&q=85",
    link: "/collections/women",
    tag: "RELAXED FITS"
  },
  {
    number: "03",
    name: "The graphic edit",
    description: "Make a statement without saying a word.",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1000&auto=format&fit=crop&q=85",
    link: "/collections/printed",
    tag: "GRAPHIC EXPRESSION"
  }
];

const offerCategories = [
  ["NEW ARRIVALS", "Fresh perspectives. Just landed.", "/collections/new-arrivals"],
  ["TRENDING NOW", "The pieces everyone is looking at.", "/collections/trending"],
  ["CUSTOM PRINTED", "Make something unmistakably yours.", "/collections/custom-printed"],
  ["BULK ORDERS", "Made for teams, events and ideas.", "/collections/bulk-printed"]
];

export default function OfferZone() {
  return (
    <main className="overflow-hidden bg-[#f8f5f0] text-[#211f1c]">

      {/* CAMPAIGN HERO */}
      <section className="relative min-h-[680px] overflow-hidden bg-[#171715] text-white sm:min-h-[760px]">
        <img
          src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=2200&auto=format&fit=crop&q=90"
          alt="THREADRARE fashion collection editorial"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-black/10"/>
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10"/>

        <div className="relative mx-auto flex min-h-[680px] max-w-[1700px] flex-col justify-between px-6 pb-10 pt-8 sm:min-h-[760px] sm:px-10 lg:px-16">
          <div className="flex items-center justify-between">
            <Link to="/" className="font-serif text-[25px] font-semibold tracking-[-0.07em]">
              THREADRARE<span className="text-[#c1a47e]">.</span>
            </Link>
            <span className="border border-white/30 px-4 py-2 text-[8px] font-bold tracking-[0.22em] text-white/85">
              THE SPECIAL EDIT
            </span>
          </div>

          <div className="max-w-[900px] py-20">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#c1a47e]"/>
              <p className="text-[9px] font-bold tracking-[0.32em] text-[#d5bd9c]">A DIFFERENT KIND OF DISCOVERY</p>
            </div>

            <h1 className="font-serif text-[clamp(76px,13vw,180px)] leading-[0.78] tracking-[-0.075em]">
              The
              <br/>
              <span className="italic text-[#d2b895]">good</span> edit.
            </h1>

            <p className="mt-9 max-w-[430px] text-[12px] leading-7 text-white/75 sm:text-[14px]">
              Discover special collections, featured selections and the latest THREADRARE shopping highlights. A little something worth finding.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#featured-edits" className="inline-flex min-h-[52px] items-center gap-4 bg-[#c1a47e] px-7 text-[9px] font-bold tracking-[0.18em] text-[#211f1c] transition hover:bg-white">
                EXPLORE THE EDIT <ArrowRight size={15}/>
              </a>
              <Link to="/shop" className="inline-flex min-h-[52px] items-center gap-3 border border-white/45 px-7 text-[9px] font-bold tracking-[0.18em] text-white transition hover:bg-white hover:text-black">
                SHOP ALL
              </Link>
            </div>
          </div>

          <div className="flex items-end justify-between border-t border-white/25 pt-5">
            <p className="text-[8px] tracking-[0.25em] text-white/60">THREADRARE / OFFERS & DISCOVERIES</p>
            <a href="#featured-edits" className="flex items-center gap-3 text-[9px] font-bold tracking-widest text-white/80">
              SCROLL TO DISCOVER <ArrowDown size={14}/>
            </a>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="border-b border-[#e6ded3] bg-white">
        <div className="mx-auto grid max-w-[1500px] gap-8 px-6 py-12 sm:px-10 md:grid-cols-[1fr_1fr_1fr] lg:px-16">
          <div className="flex items-center gap-4">
            <Sparkles className="shrink-0 text-[#a88a63]" size={23}/>
            <div>
              <p className="text-[11px] font-semibold">Curated discoveries</p>
              <p className="mt-1 text-[10px] text-[#898177]">Find your next favourite piece.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Gift className="shrink-0 text-[#a88a63]" size={23}/>
            <div>
              <p className="text-[11px] font-semibold">Special selections</p>
              <p className="mt-1 text-[10px] text-[#898177]">Explore our featured collections.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Tag className="shrink-0 text-[#a88a63]" size={23}/>
            <div>
              <p className="text-[11px] font-semibold">Offer updates</p>
              <p className="mt-1 text-[10px] text-[#898177]">Published promotions will appear here.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION EDITS */}
      <section id="featured-edits" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-[9px] font-bold tracking-[0.28em] text-[#a88a63]">CURATED FOR YOU</p>
              <h2 className="mt-4 font-serif text-4xl tracking-[-0.05em] sm:text-6xl">
                Discover the <span className="italic text-[#a88a63]">edits.</span>
              </h2>
            </div>
            <p className="max-w-[330px] text-[11px] leading-7 text-[#817a71]">
              Not everything needs a reason. Sometimes a great piece is reason enough.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {collections.map((item) => (
              <Link key={item.number} to={item.link} className="group relative block overflow-hidden bg-[#ded8cf]">
                <div className="aspect-[0.78] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/5"/>
                <div className="absolute left-6 top-6 flex items-center gap-3">
                  <span className="text-[9px] font-semibold tracking-[0.2em] text-white">{item.number}</span>
                  <span className="h-px w-7 bg-[#d2b895]"/>
                  <span className="text-[8px] font-bold tracking-[0.2em] text-white/80">{item.tag}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-7 text-white sm:p-8">
                  <h3 className="font-serif text-3xl tracking-[-0.04em] sm:text-4xl">{item.name}</h3>
                  <p className="mt-3 max-w-[260px] text-[10px] leading-6 text-white/75">{item.description}</p>
                  <div className="mt-7 flex items-center justify-between border-t border-white/30 pt-5">
                    <span className="text-[9px] font-bold tracking-[0.2em]">EXPLORE COLLECTION</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 transition group-hover:bg-white group-hover:text-black"><ArrowUpRight size={17}/></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OFFER ZONE EDITORIAL BANNER */}
      <section className="bg-[#eae2d7]">
        <div className="mx-auto grid max-w-[1700px] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
            <p className="text-[9px] font-bold tracking-[0.27em] text-[#98784e]">THE THREADRARE POINT OF VIEW</p>
            <h2 className="mt-6 font-serif text-5xl leading-[0.98] tracking-[-0.055em] sm:text-7xl">
              Good style.
              <br/>
              <span className="italic text-[#a88a63]">Good finds.</span>
            </h2>
            <p className="mt-6 max-w-[400px] text-[12px] leading-8 text-[#746d63]">
              Explore new arrivals, trending designs and distinctive printed pieces. Your next favourite might be closer than you think.
            </p>
            <Link to="/shop" className="mt-9 inline-flex w-fit items-center gap-4 border-b border-[#a88a63] pb-3 text-[9px] font-bold tracking-[0.18em]">
              DISCOVER THE COLLECTION <ArrowRight size={15}/>
            </Link>
          </div>
          <div className="relative min-h-[400px] overflow-hidden lg:min-h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1500&auto=format&fit=crop&q=85"
              alt="Fashion collection editorial"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/10"/>
            <div className="absolute bottom-7 left-7 border border-white/60 bg-black/20 px-5 py-4 text-white backdrop-blur-sm">
              <p className="text-[8px] tracking-[0.25em]">THREADRARE</p>
              <p className="mt-2 font-serif text-xl italic">Made for your own way.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY DISCOVERY */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.27em] text-[#a88a63]">FIND YOUR SOMETHING</p>
            <h2 className="mt-4 font-serif text-4xl tracking-[-0.05em] sm:text-5xl">Explore by <span className="italic text-[#a88a63]">mood.</span></h2>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2">
            {offerCategories.map(([title,description,path],i) => (
              <Link key={title} to={path} className="group flex items-center justify-between gap-5 border-b border-[#ded6cb] py-7 transition hover:border-[#a88a63]">
                <div className="flex items-center gap-5">
                  <span className="font-serif text-2xl italic text-[#b8a58d]">0{i+1}</span>
                  <div>
                    <h3 className="text-[12px] font-bold tracking-[0.13em]">{title}</h3>
                    <p className="mt-2 text-[10px] text-[#898177]">{description}</p>
                  </div>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ded6cb] transition group-hover:border-[#a88a63] group-hover:bg-[#211f1c] group-hover:text-white"><ArrowUpRight size={16}/></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* LIVE OFFERS PLACEHOLDER */}
      <section className="border-y border-[#e8e0d6] bg-white px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1200px] text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#f5efe8] text-[#a88a63]"><Tag size={25}/></span>
          <p className="mt-7 text-[9px] font-bold tracking-[0.28em] text-[#a88a63]">CURRENT PROMOTIONS</p>
          <h2 className="mt-4 font-serif text-4xl tracking-[-0.05em] sm:text-5xl">The offers edit.</h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[12px] leading-7 text-[#817a71]">
            There are no published promotional offers to display right now. Check back here for upcoming THREADRARE offers and special promotions.
          </p>
          <Link to="/shop" className="mt-8 inline-flex min-h-[50px] items-center gap-4 bg-[#211f1c] px-7 text-[9px] font-bold tracking-[0.16em] text-white transition hover:bg-[#a88a63]">
            EXPLORE ALL PRODUCTS <ArrowRight size={15}/>
          </Link>
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="bg-[#211f1c] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#c1a47e]">A LITTLE MORE THREADRARE</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Find the pieces
              <br/><span className="italic text-[#c1a47e]">that feel like you.</span>
            </h2>
          </div>
          <Link to="/shop" className="inline-flex min-h-[52px] items-center gap-4 rounded-full bg-[#c1a47e] px-8 text-[9px] font-bold tracking-[0.16em] text-[#211f1c] transition hover:bg-white">
            SHOP THREADRARE <ArrowRight size={15}/>
          </Link>
        </div>
      </section>
    </main>
  );
}
