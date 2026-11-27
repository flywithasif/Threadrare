import { Link } from "react-router-dom";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bell,
  MapPin,
  ShoppingBag,
  Sparkles,
  Store,
} from "lucide-react";

export default function StoreLocator() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F6F1] text-[#25231F]">
      {/* HERO */}
      <section className="relative px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:px-16 lg:pt-28">
        <div className="pointer-events-none absolute -right-32 top-10 h-80 w-80 rounded-full bg-[#A88A63]/[0.07] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 border border-[#A88A63]/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8C704C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A88A63]" />
              Our physical stores
            </div>

            <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-[#8C704C]">
              A new chapter is coming
            </p>

            <h1 className="max-w-2xl font-serif text-5xl leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
              A THREADRARE
              <br />
              experience,
              <br />
              <span className="italic text-[#A88A63]">closer to you.</span>
            </h1>

            <p className="mt-8 max-w-lg text-sm leading-8 text-[#77736B] sm:text-base">
              Something special is taking shape. We're planning our physical
              store experience, where you’ll soon be able to discover
              THREADRARE beyond the screen.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/"
                className="group inline-flex items-center gap-4 bg-[#27241F] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#A88A63]"
              >
                Explore online
                <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <a
                href="#our-plans"
                className="inline-flex items-center gap-3 px-3 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5F5A50] transition hover:text-[#A88A63]"
              >
                Discover more
                <ArrowDown size={14} />
              </a>
            </div>
          </div>

          {/* VISUAL */}
          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="relative aspect-[4/4.5] overflow-hidden bg-[#E9E4DA]">
              <div className="absolute inset-5 border border-[#A88A63]/40 sm:inset-8" />

              <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-[#A88A63]/50 bg-[#F8F6F1]/60">
                  <Store size={32} strokeWidth={1} className="text-[#8B714F]" />
                </div>

                <span className="text-[10px] font-medium uppercase tracking-[0.38em] text-[#8B714F]">
                  THREADRARE
                </span>

                <h2 className="mt-5 font-serif text-5xl italic tracking-tight text-[#29251F] sm:text-6xl">
                  Coming
                  <br />
                  Soon.
                </h2>

                <div className="my-7 h-px w-16 bg-[#A88A63]" />

                <p className="max-w-[230px] text-[10px] uppercase leading-6 tracking-[0.2em] text-[#777064]">
                  Our first store experience is in the making
                </p>
              </div>

              <div className="absolute bottom-8 left-8 flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#82765F]">
                <Sparkles size={13} />
                A little something special
              </div>

              <div className="absolute right-8 top-8 text-[9px] uppercase tracking-[0.2em] text-[#82765F]">
                Est. Soon
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 bg-[#27241F] px-5 py-4 text-white shadow-xl sm:-left-8 sm:px-7">
              <p className="text-[9px] uppercase tracking-[0.22em] text-[#C5AD8D]">
                The next destination
              </p>
              <p className="mt-1 font-serif text-xl italic">Coming together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* PLANNING SECTION */}
      <section
        id="our-plans"
        className="border-y border-[#E7E1D7] bg-[#F1EEE7] px-5 py-20 sm:px-8 sm:py-24 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A88A63]">
              In the making
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
              Good things take
              <span className="italic text-[#A88A63]"> thoughtful planning.</span>
            </h2>
            <p className="mt-6 text-sm leading-8 text-[#77736B]">
              We're working towards bringing the THREADRARE experience into
              the real world. Our store locations and opening plans are still
              being explored. We'll share the details when they're ready.
            </p>
          </div>

          <div className="mt-16 grid gap-px bg-[#DDD6C9] sm:grid-cols-3">
            <div className="bg-[#F1EEE7] px-7 py-10 text-center sm:px-9">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C8B69B] text-[#92744D]">
                <MapPin size={20} strokeWidth={1.4} />
              </div>
              <h3 className="mt-6 font-serif text-2xl">Locations</h3>
              <p className="mt-3 text-xs leading-7 text-[#77736B]">
                We're exploring the right places for our first store.
              </p>
              <span className="mt-5 inline-block text-[9px] uppercase tracking-[0.2em] text-[#A88A63]">
                Planning stage
              </span>
            </div>

            <div className="bg-[#F1EEE7] px-7 py-10 text-center sm:px-9">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C8B69B] text-[#92744D]">
                <Store size={20} strokeWidth={1.4} />
              </div>
              <h3 className="mt-6 font-serif text-2xl">Store experience</h3>
              <p className="mt-3 text-xs leading-7 text-[#77736B]">
                Creating a welcoming space to experience our collection.
              </p>
              <span className="mt-5 inline-block text-[9px] uppercase tracking-[0.2em] text-[#A88A63]">
                In development
              </span>
            </div>

            <div className="bg-[#F1EEE7] px-7 py-10 text-center sm:px-9">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#C8B69B] text-[#92744D]">
                <Bell size={20} strokeWidth={1.4} />
              </div>
              <h3 className="mt-6 font-serif text-2xl">Opening updates</h3>
              <p className="mt-3 text-xs leading-7 text-[#77736B]">
                Stay connected for announcements when we're ready.
              </p>
              <span className="mt-5 inline-block text-[9px] uppercase tracking-[0.2em] text-[#A88A63]">
                Coming soon
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ONLINE STORE CTA */}
      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-16">
        <div className="mx-auto max-w-5xl bg-[#28251F] px-7 py-14 text-center text-white sm:px-14 sm:py-20">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#A88A63]/60 text-[#C7AA82]">
            <ShoppingBag size={23} strokeWidth={1.3} />
          </div>

          <p className="mt-8 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C7AA82]">
            Until we meet in person
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
            Your THREADRARE journey
            <br />
            <span className="italic text-[#C7AA82]">starts online.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-white/60">
            Our online store is here for you. Explore the collection and find
            something that feels just right.
          </p>

          <Link
            to="/"
            className="group mt-9 inline-flex items-center gap-4 bg-[#B39770] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-[#28251F]"
          >
            Shop THREADRARE
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </main>
  );
}
