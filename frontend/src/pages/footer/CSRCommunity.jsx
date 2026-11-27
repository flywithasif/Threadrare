import React from "react";

const principles = [
  {
    number: "01",
    title: "People before everything",
    description:
      "A meaningful brand experience begins with respect for the people who create, choose and become part of it.",
  },
  {
    number: "02",
    title: "Thoughtful choices",
    description:
      "We believe better decisions begin with asking better questions about what we make, share and put into the world.",
  },
  {
    number: "03",
    title: "Community matters",
    description:
      "A brand becomes more meaningful when it listens, learns and makes room for the voices around it.",
  },
];

const focusAreas = [
  {
    number: "01",
    title: "People & inclusion",
    description:
      "Creating an environment where individuality, respect and different perspectives are valued.",
  },
  {
    number: "02",
    title: "Responsible thinking",
    description:
      "Continuously considering the impact of our choices and looking for opportunities to do better.",
  },
  {
    number: "03",
    title: "Community connection",
    description:
      "Listening to our customers and exploring meaningful ways to contribute to the communities around us.",
  },
  {
    number: "04",
    title: "Continuous improvement",
    description:
      "Staying open to feedback, learning from experience and making thoughtful progress over time.",
  },
];

export default function CSRCommunity() {
  const email = "info@threadrare.com";

  return (
    <main className="bg-[#fbf9f6] text-[#24221f]">

      {/* HERO */}
      <section className="overflow-hidden border-b border-[#e9e3da]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-28">

          <div className="max-w-[680px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#a1845f]">
              Beyond the brand
            </p>

            <h1 className="mt-7 font-serif text-[clamp(3.5rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.055em]">
              Better together.
              <br />
              <span className="italic text-[#a1845f]">Always.</span>
            </h1>

            <p className="mt-8 max-w-[470px] text-sm leading-8 text-[#77716a] sm:text-[15px]">
              At THREADRARE, we believe a brand is part of something bigger.
              It is connected to people, communities and the choices we make
              every day.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Community & CSR enquiry - THREADRARE")}`}
              className="mt-10 inline-flex items-center gap-8 bg-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#a1845f]"
            >
              Connect with us <span className="text-base">↗</span>
            </a>

            <p className="mt-5 text-[10px] uppercase tracking-[0.15em] text-[#9a938a]">
              PEOPLE. PURPOSE. PROGRESS.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border border-[#c9b89f]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e1d7]">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85"
                alt="People connecting and spending time together"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f1ece5] px-7 py-5">
              <p className="font-serif text-2xl italic text-[#8d7557]">
                A shared perspective.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#77716a]">
                The human side of THREADRARE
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
              Our perspective
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              A brand is only as meaningful as the impact it makes.
            </h2>
          </div>

          <div className="max-w-[680px]">
            <p className="text-[15px] leading-8 text-[#716c65]">
              We see responsibility as an ongoing way of thinking, not just
              a statement on a page. It means paying attention, listening to
              different perspectives and being thoughtful about the decisions
              we make.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#716c65]">
              Our community is an important part of that journey. Every
              conversation, suggestion and honest perspective gives us
              another opportunity to learn and improve.
            </p>
          </div>

        </div>
      </section>

      {/* EDITORIAL IMAGE */}
      <section className="px-4 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-[1600px] overflow-hidden">
          <div className="relative h-[350px] sm:h-[470px] lg:h-[580px]">
            <img
              src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=2000&q=85"
              alt="Community sharing a meaningful moment"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e4d1b7]">
                More than what we wear
              </p>
              <h2 className="mt-5 max-w-[850px] font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                The world feels better when we move forward together.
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
              What guides us
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              The principles we value.
            </h2>
          </div>

          <p className="max-w-[370px] text-sm leading-7 text-[#817a71]">
            The ideas that shape how we think about people, responsibility
            and the community around us.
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

      {/* FOCUS AREAS */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
                Areas of focus
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                Small steps. Thoughtful direction.
              </h2>
              <p className="mt-6 max-w-[430px] text-sm leading-8 text-[#77716a]">
                These are the areas that help frame our approach to
                responsible growth and meaningful community relationships.
              </p>
            </div>

            <div className="border-t border-[#d9d0c5]">
              {focusAreas.map((item) => (
                <article
                  key={item.number}
                  className="border-b border-[#d9d0c5] py-7"
                >
                  <div className="flex items-start gap-5">
                    <span className="pt-1 text-[10px] tracking-[0.2em] text-[#a1845f]">
                      {item.number}
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl">{item.title}</h3>
                      <p className="mt-3 max-w-[500px] text-[13px] leading-7 text-[#817a71]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* COMMUNITY VOICE */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">

          <div className="relative overflow-hidden bg-[#e8e0d5]">
            <img
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=85"
              alt="People coming together around a table"
              className="h-[360px] w-full object-cover sm:h-[480px]"
            />
          </div>

          <div className="max-w-[550px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Your voice matters
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Have an idea that could make a difference?
            </h2>

            <p className="mt-6 text-sm leading-8 text-[#77716a]">
              We welcome thoughtful conversations, community suggestions
              and opportunities to explore meaningful collaborations.
              If there is something you would like us to consider, we would
              love to hear from you.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Community idea - THREADRARE")}`}
              className="mt-9 inline-flex items-center gap-6 border border-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#24221f] hover:text-white"
            >
              Share your idea <span>↗</span>
            </a>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#24221f] px-6 py-24 text-center text-[#fbf9f6] sm:px-10 lg:py-32">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c1a47e]">
          Let's make it meaningful
        </p>

        <h2 className="mx-auto mt-6 max-w-[820px] font-serif text-4xl leading-tight sm:text-6xl">
          Progress begins when we come together.
        </h2>

        <p className="mx-auto mt-7 max-w-[470px] text-sm leading-8 text-[#bcb5ac]">
          Connect with THREADRARE for community ideas, suggestions and
          collaboration enquiries.
        </p>

        <a
          href={`mailto:${email}?subject=${encodeURIComponent("Connect with THREADRARE")}`}
          className="mt-10 inline-flex items-center gap-8 bg-[#c1a47e] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#24221f] transition hover:bg-[#e0c8a7]"
        >
          Get in touch <span className="text-base">↗</span>
        </a>

        <p className="mt-6 text-xs text-[#a9a198]">{email}</p>
      </section>

    </main>
  );
}
