import React from "react";

const values = [
  {
    number: "01",
    title: "The product",
    description:
      "The details, design and experience of the pieces you choose.",
  },
  {
    number: "02",
    title: "The experience",
    description:
      "Every step of your journey, from discovering a piece to receiving it.",
  },
  {
    number: "03",
    title: "Your perspective",
    description:
      "The honest thoughts and personal stories that help us keep improving.",
  },
];

export default function ThreadrareTestimonialsPage() {
  const email = "info@threadrare.com";

  return (
    <main className="bg-[#fbf9f6] text-[#24221f]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e3da]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-28">
          <div className="max-w-[680px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#a1845f]">
              The THREADRARE journal
            </p>

            <h1 className="mt-7 font-serif text-[clamp(3.5rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.055em]">
              Your words.
              <br />
              <span className="italic text-[#a1845f]">Our story.</span>
            </h1>

            <p className="mt-8 max-w-[470px] text-sm leading-8 text-[#77716a] sm:text-[15px]">
              Every experience has a story behind it. This space is dedicated
              to the people who make THREADRARE what it is — our customers.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Share my THREADRARE experience")}`}
              className="mt-10 inline-flex items-center gap-8 bg-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#a1845f]"
            >
              Share your experience <span className="text-base">↗</span>
            </a>

            <p className="mt-5 text-[10px] uppercase tracking-[0.15em] text-[#9a938a]">
              REAL EXPERIENCES. HONEST PERSPECTIVES.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border border-[#c9b89f]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e1d7]">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1200&q=85"
                alt="Fashion editorial representing personal style"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f1ece5] px-7 py-5">
              <p className="font-serif text-2xl italic text-[#8d7557]">
                Style is personal.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#77716a]">
                Every story is different
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              A note from us
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              The best part of what we do is you.
            </h2>
          </div>

          <div className="max-w-[680px]">
            <p className="text-[15px] leading-8 text-[#716c65]">
              A brand is more than the things it creates. It is also the
              people who discover it, make it their own and bring their
              individuality into the experience.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#716c65]">
              We want to hear what you think — what you loved, what could be
              better and what made your experience memorable. Your feedback
              gives us an opportunity to learn and improve.
            </p>
          </div>
        </div>
      </section>

      {/* CUSTOMER STORIES */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">
          <div className="mx-auto max-w-[700px] text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Customer stories
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Every voice deserves a place.
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#77716a]">
              We believe customer feedback should be genuine, transparent
              and shared with permission.
            </p>
          </div>

          <div className="mx-auto mt-14 max-w-[850px] border border-[#d9d0c5] bg-[#f8f5f0] px-7 py-14 text-center sm:px-14 sm:py-20">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#c9b89f] font-serif text-2xl italic text-[#a1845f]">
              T
            </div>

            <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a1845f]">
              Your story belongs here
            </p>

            <h3 className="mx-auto mt-5 max-w-[580px] font-serif text-3xl leading-tight sm:text-4xl">
              We'd love to hear about your THREADRARE experience.
            </h3>

            <p className="mx-auto mt-5 max-w-[480px] text-sm leading-8 text-[#817a71]">
              Customer stories will appear here as genuine feedback is
              collected and approved for publication. We don't publish
              invented reviews or unverified customer quotes.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("My THREADRARE customer story")}`}
              className="mt-9 inline-flex items-center gap-6 border border-[#28251f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#28251f] hover:text-white"
            >
              Write your story <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* WHAT WE VALUE */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              What we listen for
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              Your feedback matters.
            </h2>
          </div>
          <p className="max-w-[370px] text-sm leading-7 text-[#817a71]">
            Different perspectives help us understand what we're doing well
            and where we can do better.
          </p>
        </div>

        <div className="grid border-t border-[#ded7cd] md:grid-cols-3">
          {values.map((item) => (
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

      {/* EDITORIAL BANNER */}
      <section className="px-4 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-[1600px] overflow-hidden">
          <div className="relative h-[350px] sm:h-[470px] lg:h-[560px]">
            <img
              src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=2000&q=85"
              alt="Fashion collection and personal style"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e4d1b7]">
                Beyond the product
              </p>
              <h2 className="mt-5 max-w-[750px] font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                It's the feeling that makes it yours.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#24221f] px-6 py-24 text-center text-[#fbf9f6] sm:px-10 lg:py-32">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c1a47e]">
          Be part of our story
        </p>

        <h2 className="mx-auto mt-6 max-w-[800px] font-serif text-4xl leading-tight sm:text-6xl">
          Your experience could inspire someone else's.
        </h2>

        <p className="mx-auto mt-7 max-w-[470px] text-sm leading-8 text-[#bcb5ac]">
          Have something to share? Send us your feedback, thoughts or
          suggestions. We'd be happy to hear from you.
        </p>

        <a
          href={`mailto:${email}?subject=${encodeURIComponent("Share my THREADRARE experience")}`}
          className="mt-10 inline-flex items-center gap-8 bg-[#c1a47e] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#24221f] transition hover:bg-[#e0c8a7]"
        >
          Share your experience <span className="text-base">↗</span>
        </a>

        <p className="mt-6 text-xs text-[#a9a198]">{email}</p>
      </section>
    </main>
  );
}
