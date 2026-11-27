import { Link } from "react-router-dom";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Sparkles,
  MoveUpRight, Heart, Layers3, ScanFace
} from "lucide-react";

const imageOne = "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1800&q=85";
const imageTwo = "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=85";
const imageThree = "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85";
const imageFour = "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85";

const principles = [
  {
    number: "01",
    icon: ScanFace,
    title: "Individuality, always.",
    description: "Personal style should feel personal. We believe what you wear should reflect who you are, not simply what everyone else is wearing."
  },
  {
    number: "02",
    icon: Layers3,
    title: "Details make the difference.",
    description: "From the overall look to the smallest details, we believe thoughtful choices make everyday essentials more meaningful."
  },
  {
    number: "03",
    icon: Heart,
    title: "Made for everyday life.",
    description: "Style should fit naturally into your life. Our direction is rooted in wearable ideas, easy expression and everyday versatility."
  }
];

export default function About() {
  return (
    <main className="overflow-hidden bg-[#f8f5f0] text-[#211f1c]">

      {/* HERO */}
      <section className="relative min-h-[650px] bg-[#211f1c] text-white lg:min-h-[760px]">
        <img
          src={imageOne}
          alt="THREADRARE fashion editorial"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

        <div className="relative mx-auto flex min-h-[650px] max-w-[1700px] flex-col justify-between px-6 pb-12 pt-9 sm:px-10 lg:min-h-[760px] lg:px-16 lg:pb-16">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-serif text-[25px] font-semibold tracking-[-0.07em]">
                THREADRARE<span className="text-[#c1a47e]">.</span>
              </p>
              <p className="mt-1 text-[8px] tracking-[0.3em] text-white/60">MADE FOR YOUR OWN WAY</p>
            </div>
            <span className="hidden border border-white/30 px-5 py-3 text-[9px] tracking-[0.2em] sm:block">
              THE BRAND STORY
            </span>
          </div>

          <div className="max-w-[950px] pb-8">
            <p className="mb-7 flex items-center gap-3 text-[9px] font-semibold tracking-[0.3em] text-[#d5bd9d]">
              <span className="h-px w-8 bg-[#c1a47e]" />
              A DIFFERENT POINT OF VIEW
            </p>

            <h1 className="font-serif text-[clamp(58px,10vw,132px)] leading-[0.88] tracking-[-0.065em]">
              Not made to
              <br />
              <span className="italic text-[#c1a47e]">blend in.</span>
            </h1>

            <div className="mt-9 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <p className="max-w-[460px] text-[13px] leading-8 text-white/75 sm:text-[15px]">
                THREADRARE is about personal expression, thoughtful everyday style and the freedom to make your own rules.
              </p>
              <a href="#our-story" className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/40 transition hover:bg-white hover:text-black">
                <ArrowDown size={20}/>
              </a>
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/25 pt-5 text-[8px] tracking-[0.2em] text-white/60">
            <span>EST. IN THE SPIRIT OF INDIVIDUALITY</span>
            <span>01 — OUR STORY</span>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section id="our-story" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto grid max-w-[1500px] items-center gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
          <div>
            <p className="text-[9px] font-bold tracking-[0.27em] text-[#a88a63]">THE IDEA BEHIND THE NAME</p>
            <h2 className="mt-7 max-w-[720px] font-serif text-[clamp(43px,6vw,78px)] leading-[1.02] tracking-[-0.06em]">
              Your style.
              <br/>
              Your perspective.
              <br/>
              <span className="italic text-[#a88a63]">Your story.</span>
            </h2>
            <p className="mt-8 max-w-[570px] text-[13px] leading-8 text-[#77716b]">
              We believe getting dressed is more than a daily routine. It is a small way of expressing yourself, discovering what feels right and showing the world a little of who you are.
            </p>
            <p className="mt-5 max-w-[570px] text-[13px] leading-8 text-[#77716b]">
              THREADRARE brings this belief into everyday fashion through a considered point of view on clothing, simplicity and individual expression.
            </p>
            <div className="mt-9 h-px max-w-[450px] bg-[#ded5ca]"/>
            <p className="mt-6 font-serif text-[19px] italic text-[#9b8061]">Wear what feels like you.</p>
          </div>

          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="absolute -right-5 -top-5 h-32 w-32 border border-[#d9cbbb]"/>
            <img src={imageTwo} alt="Contemporary fashion and personal style" className="relative z-10 aspect-[4/5] w-full object-cover"/>
            <div className="absolute -bottom-7 -left-7 z-20 bg-[#211f1c] px-7 py-6 text-white sm:px-9">
              <p className="text-[8px] tracking-[0.24em] text-[#c1a47e]">THE THREADRARE MINDSET</p>
              <p className="mt-3 font-serif text-[22px] italic">Be your own kind.</p>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="bg-[#eae3da] px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1350px] text-center">
          <p className="text-[9px] font-bold tracking-[0.28em] text-[#927655]">WHAT WE BELIEVE</p>
          <h2 className="mx-auto mt-8 max-w-[1100px] font-serif text-[clamp(36px,6vw,76px)] leading-[1.1] tracking-[-0.05em]">
            Fashion is not about following a rulebook.
            <span className="italic text-[#9b8061]"> It is about writing your own.</span>
          </h2>
          <p className="mx-auto mt-8 max-w-[570px] text-[12px] leading-7 text-[#77716b]">
            We are here for the people who appreciate simplicity, enjoy individuality and find their own meaning in everyday style.
          </p>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[9px] font-bold tracking-[0.27em] text-[#a88a63]">THE WAY WE THINK</p>
              <h2 className="mt-5 font-serif text-4xl tracking-[-0.05em] sm:text-6xl">
                The things that <span className="italic text-[#a88a63]">matter.</span>
              </h2>
            </div>
            <p className="max-w-[350px] text-[12px] leading-7 text-[#817a71]">
              Three ideas shape the THREADRARE perspective and the experience we want to create.
            </p>
          </div>

          <div className="mt-14 grid border-y border-[#ded6cc] md:grid-cols-3 md:divide-x md:divide-[#ded6cc]">
            {principles.map(({number,icon:Icon,title,description}) => (
              <article key={number} className="py-9 md:px-8 md:py-12 first:md:pl-0 last:md:pr-0">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d9cbbb] text-[#9b8061]"><Icon size={21}/></span>
                  <span className="text-[9px] tracking-[0.2em] text-[#a88a63]">{number}</span>
                </div>
                <h3 className="mt-9 font-serif text-[25px] tracking-[-0.04em]">{title}</h3>
                <p className="mt-4 max-w-[340px] text-[12px] leading-7 text-[#817a71]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL IMAGE */}
      <section className="relative min-h-[480px] overflow-hidden bg-[#211f1c] sm:min-h-[600px]">
        <img src={imageFour} alt="Fashion and individuality editorial" className="absolute inset-0 h-full w-full object-cover opacity-60"/>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent"/>
        <div className="relative mx-auto flex min-h-[480px] max-w-[1500px] items-center px-6 py-20 sm:min-h-[600px] sm:px-10 lg:px-16">
          <div className="max-w-[730px] text-white">
            <p className="text-[9px] font-bold tracking-[0.3em] text-[#d3b991]">A NOTE ON PERSONAL STYLE</p>
            <h2 className="mt-7 font-serif text-[clamp(45px,7vw,88px)] leading-[1.02] tracking-[-0.055em]">
              There is no one way
              <br/>to <span className="italic text-[#c1a47e]">be you.</span>
            </h2>
            <p className="mt-7 max-w-[450px] text-[12px] leading-8 text-white/70">
              Trends come and go. Personal expression is what makes style meaningful. Find what feels right and make it your own.
            </p>
          </div>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="px-6 py-20 sm:px-10 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[9px] font-bold tracking-[0.27em] text-[#a88a63]">EXPLORE THE WORLD OF THREADRARE</p>
              <h2 className="mt-5 font-serif text-4xl tracking-[-0.05em] sm:text-6xl">Find your <span className="italic text-[#a88a63]">expression.</span></h2>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.12em] transition hover:text-[#a88a63]">EXPLORE ALL <ArrowUpRight size={15}/></Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Link to="/collections/men" className="group relative overflow-hidden bg-[#e8e1d8]">
              <img src={imageThree} alt="Everyday T-shirt collection" className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"/>
              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6 text-white sm:p-8">
                <div><p className="text-[8px] tracking-[0.25em] text-white/70">01 / COLLECTION</p><h3 className="mt-2 font-serif text-3xl">Men</h3></div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-black"><ArrowUpRight size={18}/></span>
              </div>
            </Link>

            <Link to="/collections/women" className="group relative overflow-hidden bg-[#e8e1d8]">
              <img src={imageFour} alt="Contemporary fashion collection" className="aspect-[5/4] w-full object-cover transition duration-700 group-hover:scale-105"/>
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"/>
              <div className="absolute bottom-0 left-0 flex w-full items-end justify-between p-6 text-white sm:p-8">
                <div><p className="text-[8px] tracking-[0.25em] text-white/70">02 / COLLECTION</p><h3 className="mt-2 font-serif text-3xl">Women</h3></div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/60 transition group-hover:bg-white group-hover:text-black"><ArrowUpRight size={18}/></span>
              </div>
            </Link>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {[
              ["Printed T-shirts","/collections/printed"],
              ["New Arrivals","/collections/new-arrivals"],
              ["Custom Printed","/collections/custom-printed"]
            ].map(([label,path],i) => (
              <Link key={path} to={path} className="flex items-center justify-between border-b border-[#ded6cc] py-6 transition hover:border-[#a88a63]">
                <span><small className="block text-[8px] tracking-[0.2em] text-[#a88a63]">0{i+3} / DISCOVER</small><b className="mt-2 block font-serif text-[19px] font-normal">{label}</b></span>
                <MoveUpRight size={18} className="text-[#a88a63]"/>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#211f1c] px-6 py-20 text-white sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-9 md:flex-row md:items-end">
          <div>
            <p className="text-[9px] font-bold tracking-[0.28em] text-[#c1a47e]">YOUR STORY STARTS HERE</p>
            <h2 className="mt-6 font-serif text-[clamp(42px,6vw,76px)] leading-[1.02] tracking-[-0.05em]">
              Make it yours.
              <br/><span className="italic text-[#c1a47e]">Make it THREADRARE.</span>
            </h2>
            <p className="mt-6 max-w-[460px] text-[12px] leading-7 text-white/55">Discover pieces that leave room for your own point of view.</p>
          </div>
          <Link to="/shop" className="inline-flex min-h-[56px] items-center gap-5 rounded-full bg-[#c1a47e] px-8 text-[10px] font-bold tracking-[0.13em] text-[#211f1c] transition hover:bg-white">
            DISCOVER THE COLLECTION <ArrowRight size={16}/>
          </Link>
        </div>
      </section>
    </main>
  );
}
