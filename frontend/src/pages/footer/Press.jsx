import React from "react";

const mediaHighlights = [
  {
    number: "01",
    title: "The brand",
    description:
      "THREADRARE is a contemporary streetwear brand focused on expressive graphics, oversized silhouettes and everyday fashion.",
  },
  {
    number: "02",
    title: "The aesthetic",
    description:
      "A considered approach to modern streetwear, bringing together statement designs, relaxed fits and individual expression.",
  },
  {
    number: "03",
    title: "The experience",
    description:
      "An online destination for people who want their personal style to say something beyond the ordinary.",
  },
];

export default function PressPage() {
  const email = "help@threadrare.com";

  const subject = (value) =>
    `mailto:${email}?subject=${encodeURIComponent(value)}`;

  return (
    <main className="bg-[#fbf9f6] text-[#24221f]">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e3da]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-28">
          <div className="max-w-[690px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#a1845f]">
              THREADRARE / PRESS & MEDIA
            </p>

            <h1 className="mt-7 font-serif text-[clamp(3.5rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.055em]">
              Stories worth
              <br />
              <span className="italic text-[#a1845f]">sharing.</span>
            </h1>

            <p className="mt-8 max-w-[480px] text-sm leading-8 text-[#77716a] sm:text-[15px]">
              Welcome to the THREADRARE press room. Explore our brand,
              discover our point of view and connect with us for media
              enquiries, features and creative conversations.
            </p>

            <a
              href={subject("Press and media enquiry - THREADRARE")}
              className="mt-10 inline-flex items-center gap-8 bg-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#a1845f]"
            >
              Get in touch <span className="text-base">↗</span>
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-[570px]">
            <div className="absolute -right-4 -top-5 h-28 w-28 border border-[#c9b89f]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e8e0d5]">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85"
                alt="Contemporary fashion editorial"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f1ece5] px-7 py-5">
              <p className="font-serif text-2xl italic text-[#8d7557]">
                Built different.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#77716a]">
                The THREADRARE perspective
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND INTRO */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              The brand / 01
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              A different point of view on streetwear.
            </h2>
          </div>

          <div className="max-w-[690px]">
            <p className="text-[15px] leading-8 text-[#716c65]">
              THREADRARE is a contemporary streetwear label built around
              personal expression. With oversized silhouettes, statement
              graphics and modern everyday essentials, the brand brings
              together comfort and individual style.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#716c65]">
              Our perspective is simple: fashion should feel personal.
              What you wear is an extension of who you are, and your style
              should never have to follow someone else's rules.
            </p>
          </div>
        </div>
      </section>

      {/* EDITORIAL IMAGE */}
      <section className="px-4 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-[1600px] overflow-hidden bg-[#d8d0c5]">
          <div className="relative h-[350px] sm:h-[470px] lg:h-[600px]">
            <img
              src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=2000&q=85"
              alt="Modern streetwear fashion editorial"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/35" />
            <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-14 lg:p-20">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e4d1b7]">
                Our point of view
              </p>
              <h2 className="mt-4 max-w-[760px] font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                Wear your perspective. Own your identity.
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND PILLARS */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Inside THREADRARE
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              What defines us.
            </h2>
          </div>
          <p className="max-w-[380px] text-sm leading-7 text-[#817a71]">
            A closer look at the ideas and aesthetics behind the brand.
          </p>
        </div>

        <div className="grid border-t border-[#ded7cd] md:grid-cols-3">
          {mediaHighlights.map((item) => (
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

      {/* MEDIA ENQUIRIES */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-20 lg:py-28">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Press / Media enquiries
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Have a story in mind?
            </h2>
            <p className="mt-6 max-w-[430px] text-sm leading-8 text-[#77716a]">
              For editorial enquiries, brand features, interviews,
              collaborations or other media-related questions, we'd be
              happy to hear from you.
            </p>
          </div>

          <div className="border-t border-[#d9d0c5]">
            {[
              "Editorial and publication enquiries",
              "Brand features and interviews",
              "Creative collaborations",
              "Product and brand information",
            ].map((item, index) => (
              <div
                key={item}
                className="flex items-center justify-between gap-5 border-b border-[#d9d0c5] py-6"
              >
                <div className="flex items-center gap-5">
                  <span className="text-[10px] text-[#a1845f]">
                    0{index + 1}
                  </span>
                  <span className="font-serif text-lg sm:text-xl">
                    {item}
                  </span>
                </div>
                <span className="text-lg text-[#a1845f]">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEDIA KIT */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">
        <div className="border border-[#ded7cd] bg-[#f6f2ec] p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-[650px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Media resources
            </p>
            <h2 className="mt-5 font-serif text-3xl sm:text-4xl">
              Looking for brand information?
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#77716a]">
              Need product information, brand details or visual assets for
              a feature? Send us your publication details and requirements.
              Our team can guide you on available resources.
            </p>
          </div>

          <a
            href={subject("THREADRARE media resources request")}
            className="mt-8 inline-flex shrink-0 items-center gap-6 border border-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#24221f] hover:text-white lg:mt-0"
          >
            Request resources <span>↗</span>
          </a>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#24221f] px-6 py-24 text-center text-[#fbf9f6] sm:px-10 lg:py-32">
        <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#c1a47e]">
          Let's connect
        </p>
        <h2 className="mx-auto mt-6 max-w-[850px] font-serif text-4xl leading-tight sm:text-6xl lg:text-7xl">
          Every great story starts with a conversation.
        </h2>
        <p className="mx-auto mt-7 max-w-[460px] text-sm leading-8 text-[#bcb5ac]">
          Reach out to THREADRARE for press, media and brand-related
          enquiries.
        </p>
        <a
          href={subject("Press and media enquiry - THREADRARE")}
          className="mt-10 inline-flex items-center gap-8 bg-[#c1a47e] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#24221f] transition hover:bg-[#e0c8a7]"
        >
          Contact THREADRARE <span className="text-base">↗</span>
        </a>
        <p className="mt-6 text-xs text-[#a9a198]">{email}</p>
      </section>
    </main>
  );
}
