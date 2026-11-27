import React from "react";
import { Link } from "react-router-dom";

const principles = [
  {
    number: "01",
    title: "Individuality first",
    description:
      "We believe the best ideas come from people who bring their own perspective. Be curious, be original, and never be afraid to think differently.",
  },
  {
    number: "02",
    title: "Details matter",
    description:
      "From the first idea to the final experience, we care about the little things that make a meaningful difference.",
  },
  {
    number: "03",
    title: "Grow together",
    description:
      "Good work is a shared effort. We value thoughtful collaboration, honest conversations, and learning along the way.",
  },
];

const areas = [
  "Creative & Design",
  "E-commerce & Operations",
  "Marketing & Content",
  "Technology",
  "Customer Experience",
];

export default function Careers() {
  const email = "info@threadrare.com";

  return (
    <main className="bg-[#fbf9f6] text-[#24221f]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e3da]">
        <div className="mx-auto grid min-h-[590px] max-w-[1440px] grid-cols-1 items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-24">
          <div className="relative z-10 max-w-[680px]">
            <p className="mb-7 text-[10px] font-semibold uppercase tracking-[0.34em] text-[#a1845f]">
              Careers at THREADRARE
            </p>

            <h1 className="font-serif text-[clamp(3.5rem,7.5vw,7.2rem)] leading-[0.96] tracking-[-0.055em]">
              Make room
              <br />
              for <span className="italic text-[#a1845f]">different.</span>
            </h1>

            <p className="mt-8 max-w-[470px] text-[14px] leading-8 text-[#77716a] sm:text-[15px]">
              We're building a brand for people who see things differently.
              If you care about creativity, thoughtful details, and meaningful
              experiences, we'd love to hear from you.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Career opportunity at THREADRARE")}`}
              className="mt-10 inline-flex items-center gap-8 border border-[#28251f] bg-[#28251f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition duration-300 hover:border-[#a1845f] hover:bg-[#a1845f]"
            >
              Introduce yourself
              <span className="text-base">↗</span>
            </a>

            <p className="mt-5 text-[10px] tracking-[0.08em] text-[#9a938a]">
              GOOD PEOPLE. FRESH PERSPECTIVES. BETTER IDEAS.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="absolute -right-4 -top-5 h-28 w-28 border border-[#c9b89f]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e1d7]">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                alt="Creative team collaborating around a table"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f1ece5] px-6 py-5 sm:px-8">
              <p className="font-serif text-2xl italic text-[#8d7557]">
                Different by design.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#77716a]">
                The THREADRARE mindset
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              More than a workplace
            </p>
            <p className="mt-5 font-serif text-3xl leading-tight sm:text-4xl">
              A place for people who care about what they create.
            </p>
          </div>

          <div className="max-w-[690px]">
            <p className="text-[15px] leading-8 text-[#716c65]">
              THREADRARE is about personal style, individual expression, and
              the details that make everyday life feel a little more
              interesting. The people behind a brand shape its character.
              That's why we value fresh thinking, responsibility, and a
              willingness to keep learning.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#716c65]">
              Whether your strength is creative thinking, technology,
              communication, or getting things done, we're interested in
              people who bring care and intent to their work.
            </p>
          </div>
        </div>
      </section>

      {/* CULTURE IMAGE */}
      <section className="px-4 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-[1600px] overflow-hidden bg-[#d8d0c5]">
          <div className="relative h-[320px] sm:h-[440px] lg:h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=2000&q=85"
              alt="Thoughtful and creative workspace"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-14 lg:p-20">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e4d1b7]">
                The way we think
              </p>
              <h2 className="mt-4 max-w-[700px] font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                Good work starts with a different point of view.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              What matters to us
            </p>
            <h2 className="mt-5 font-serif text-4xl tracking-tight sm:text-5xl">
              How we work.
            </h2>
          </div>
          <p className="max-w-[370px] text-sm leading-7 text-[#817a71]">
            The principles that shape the way we approach our work and the
            people we work with.
          </p>
        </div>

        <div className="grid border-t border-[#ded7cd] md:grid-cols-3">
          {principles.map((item) => (
            <article
              key={item.number}
              className="border-b border-[#ded7cd] py-9 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <span className="text-[11px] tracking-[0.2em] text-[#a1845f]">
                {item.number}
              </span>
              <h3 className="mt-8 font-serif text-2xl">{item.title}</h3>
              <p className="mt-5 text-[13px] leading-7 text-[#817a71]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
                Find your place
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                Where could you make a difference?
              </h2>
              <p className="mt-6 max-w-[430px] text-sm leading-8 text-[#77716a]">
                We're open to hearing from people with different skills,
                experiences, and ideas. Tell us what you do best and how
                you'd like to contribute.
              </p>
            </div>

            <div className="border-t border-[#d9d0c5]">
              {areas.map((area, index) => (
                <div
                  key={area}
                  className="flex items-center justify-between gap-5 border-b border-[#d9d0c5] py-5"
                >
                  <div className="flex items-center gap-5">
                    <span className="text-[10px] text-[#a1845f]">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-xl sm:text-2xl">
                      {area}
                    </span>
                  </div>
                  <span className="text-lg text-[#a1845f]">↗</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-14 border border-[#d9d0c5] bg-[#f8f5f0] p-7 sm:p-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a1845f]">
              Current openings
            </p>
            <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-serif text-2xl">
                  No listed vacancies right now.
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#817a71]">
                  That doesn't mean we aren't interested in meeting the right
                  people. Send us your introduction and portfolio.
                </p>
              </div>
              <a
                href={`mailto:${email}?subject=${encodeURIComponent("Open application - THREADRARE")}`}
                className="inline-flex shrink-0 items-center justify-center gap-5 border border-[#28251f] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#28251f] hover:text-white"
              >
                Send open application <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* APPLICATION */}
      <section className="bg-[#24221f] px-6 py-24 text-center text-[#fbf9f6] sm:px-10 lg:py-32">
        <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#c1a47e]">
          Your next chapter
        </p>
        <h2 className="mx-auto mt-6 max-w-[850px] font-serif text-4xl leading-tight sm:text-6xl lg:text-7xl">
          Have something different to bring?
        </h2>
        <p className="mx-auto mt-7 max-w-[480px] text-sm leading-8 text-[#bcb5ac]">
          We'd like to know about it. Share a little about yourself, your
          experience, and what excites you about THREADRARE.
        </p>
        <a
          href={`mailto:${email}?subject=${encodeURIComponent("Let's connect - THREADRARE Careers")}`}
          className="mt-10 inline-flex items-center gap-8 bg-[#c1a47e] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#24221f] transition hover:bg-[#e0c8a7]"
        >
          Write to our team <span className="text-base">↗</span>
        </a>
        <p className="mt-6 text-xs text-[#a9a198]">{email}</p>
      </section>
    </main>
  );
}
