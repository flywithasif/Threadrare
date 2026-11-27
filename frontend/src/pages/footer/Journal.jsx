import React from "react";

const stories = [
  {
    number: "01",
    category: "THE STYLE EDIT",
    title: "The art of wearing less, better.",
    description:
      "A thoughtful approach to getting dressed. Discover how considered choices, clean silhouettes and effortless combinations can shape a wardrobe that feels entirely your own.",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85",
    read: "STYLE NOTES",
  },
  {
    number: "02",
    category: "WARDROBE JOURNAL",
    title: "Everyday essentials, reimagined.",
    description:
      "The pieces we reach for again and again are often the ones that matter most. Explore the appeal of versatile staples and understated styling.",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85",
    read: "THE WARDROBE",
  },
  {
    number: "03",
    category: "CULTURE & EXPRESSION",
    title: "Personal style has no uniform.",
    description:
      "Fashion is more than following a trend. It is a way to express a point of view, experiment with identity and make everyday dressing feel personal.",
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
    read: "PERSPECTIVES",
  },
];

export default function Journal() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f4] text-[#292821]">
      <div className="mx-auto max-w-[1600px] px-5 pb-20 sm:px-8 lg:px-14">

        <div className="flex items-center justify-between border-b border-[#dedbd3] py-5">
          <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#8e887d]">
            THREADRARE / JOURNAL
          </p>
          <p className="text-[9px] uppercase tracking-[0.2em] text-[#8e887d]">
            Style · Culture · Perspective
          </p>
        </div>

        <section className="pb-10 pt-14 text-center sm:pb-14 sm:pt-20">
          <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.35em] text-[#9b8060]">
            THE THREADRARE JOURNAL
          </p>
          <h1 className="font-serif text-[clamp(4rem,12vw,10.5rem)] font-normal leading-[0.82] tracking-[-0.075em]">
            The art of
            <br />
            <span className="italic text-[#a58a69]">being you.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-lg text-xs leading-7 text-[#77736b] sm:text-sm">
            A journal of personal style, thoughtful dressing and the culture
            that inspires us. Ideas to explore. Stories worth keeping.
          </p>
        </section>

        <section className="relative mt-8 overflow-hidden bg-[#dedbd3]">
          <div className="grid min-h-[540px] lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[390px] overflow-hidden lg:min-h-[650px]">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=90"
                alt="Fashion editorial portrait"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
              <span className="absolute bottom-6 left-6 text-[9px] font-medium uppercase tracking-[0.25em] text-white">
                THE EDIT / 001
              </span>
            </div>

            <div className="flex flex-col justify-center bg-[#eae7df] px-7 py-12 sm:px-12 lg:px-16 xl:px-20">
              <p className="mb-7 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9b8060]">
                THE FEATURED STORY
              </p>
              <h2 className="max-w-xl font-serif text-4xl font-normal leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Style is not what you wear. It is how you make it yours.
              </h2>
              <div className="my-8 h-px w-16 bg-[#a58a69]" />
              <p className="max-w-md text-sm leading-8 text-[#77736b]">
                Trends come and go. Personal style is something you discover,
                refine and make your own. We explore the little decisions that
                turn getting dressed into a form of self-expression.
              </p>
              <a
                href="/collections"
                className="mt-10 inline-flex w-fit items-center gap-5 border-b border-[#8c806e] pb-3 text-[9px] font-semibold uppercase tracking-[0.2em] transition hover:gap-8"
              >
                Explore the collection <span className="text-lg">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="pb-12 pt-20 sm:pt-28">
          <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#dedbd3] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9b8060]">
                NOTES FROM OUR WORLD
              </p>
              <h2 className="font-serif text-4xl font-normal tracking-[-0.045em] sm:text-5xl">
                Stories & perspectives.
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-6 text-[#858078]">
              A considered collection of ideas on style, wardrobe and
              self-expression.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {stories.map((story) => (
              <article key={story.number} className="group">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e6df]">
                  <img
                    src={story.image}
                    alt={story.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute left-4 top-4 bg-[#f8f7f4] px-3 py-2 text-[8px] font-semibold tracking-[0.2em]">
                    {story.number}
                  </span>
                </div>

                <div className="pt-6">
                  <p className="mb-3 text-[9px] font-semibold tracking-[0.22em] text-[#9b8060]">
                    {story.category}
                  </p>
                  <h3 className="max-w-sm font-serif text-2xl font-normal leading-tight tracking-[-0.025em] sm:text-[27px]">
                    {story.title}
                  </h3>
                  <p className="mt-4 text-xs leading-7 text-[#858078]">
                    {story.description}
                  </p>
                  <a
                    href="/collections"
                    className="mt-6 inline-flex items-center gap-4 border-b border-[#c9c4b9] pb-2 text-[9px] font-semibold uppercase tracking-[0.18em] transition hover:border-[#292821]"
                  >
                    Explore {story.read} <span className="text-base">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="relative mt-12 overflow-hidden bg-[#292821] px-7 py-16 text-center text-[#f8f7f4] sm:px-12 sm:py-24">
          <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.32em] text-[#c0a783]">
            A NOTE TO REMEMBER
          </p>
          <h2 className="mx-auto max-w-3xl font-serif text-4xl font-normal leading-[1.1] tracking-[-0.04em] sm:text-6xl">
            Wear what feels like <span className="italic text-[#c0a783]">you.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-md text-xs leading-7 text-[#c7c2b8]">
            Find your point of view. Discover pieces that feel right.
            Make every outfit your own.
          </p>
          <a
            href="/collections"
            className="mt-9 inline-flex items-center gap-4 border border-[#b8a58a] px-8 py-4 text-[9px] font-semibold uppercase tracking-[0.2em] transition hover:bg-[#f8f7f4] hover:text-[#292821]"
          >
            Discover THREADRARE <span className="text-base">↗</span>
          </a>
        </section>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-[#dedbd3] pt-6 text-[9px] uppercase tracking-[0.2em] text-[#969084] sm:flex-row">
          <span>THREADRARE JOURNAL</span>
          <span>Style is personal. Make it yours.</span>
        </div>
      </div>
    </main>
  );
}
