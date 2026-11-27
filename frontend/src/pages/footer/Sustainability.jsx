import React from "react";

const principles = [
  {
    number: "01",
    title: "Buy with intention",
    description:
      "Choose pieces that feel right for your personal style and consider how often you will wear and enjoy them.",
  },
  {
    number: "02",
    title: "Care for what you own",
    description:
      "Following garment care instructions can help you maintain the appearance and condition of your clothing for longer.",
  },
  {
    number: "03",
    title: "Make informed choices",
    description:
      "Look at product descriptions, fabric composition and care information before making a purchase.",
  },
];

const practices = [
  {
    number: "01",
    title: "Thoughtful shopping",
    description:
      "Take time to explore product details, understand what you are buying and choose according to your needs.",
  },
  {
    number: "02",
    title: "Garment longevity",
    description:
      "Read care labels, follow washing instructions and store your clothing thoughtfully to help maintain it.",
  },
  {
    number: "03",
    title: "Responsible consumption",
    description:
      "Consider what you already own, avoid unnecessary purchases and make the most of the pieces in your wardrobe.",
  },
  {
    number: "04",
    title: "Transparency",
    description:
      "We believe product information should be clear, useful and specific so customers can make informed decisions.",
  },
];

export default function Sustainability() {
  const email = "info@threadrare.com";

  return (
    <main className="bg-[#fbf9f6] text-[#24221f]">

      {/* HERO */}
      <section className="overflow-hidden border-b border-[#e9e3da]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20 lg:py-28">

          <div className="max-w-[680px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#a1845f]">
              A more thoughtful perspective
            </p>

            <h1 className="mt-7 font-serif text-[clamp(3.5rem,7.5vw,7rem)] leading-[0.96] tracking-[-0.055em]">
              Think beyond
              <br />
              <span className="italic text-[#a1845f]">the moment.</span>
            </h1>

            <p className="mt-8 max-w-[480px] text-sm leading-8 text-[#77716a] sm:text-[15px]">
              At THREADRARE, we believe personal style and thoughtful
              decisions can go hand in hand. A better relationship with
              fashion starts with awareness, care and informed choices.
            </p>

            <a
              href="#our-approach"
              className="mt-10 inline-flex items-center gap-8 bg-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#a1845f]"
            >
              Explore our approach <span className="text-base">↓</span>
            </a>

            <p className="mt-5 text-[10px] uppercase tracking-[0.15em] text-[#9a938a]">
              STYLE WITH THOUGHT. CHOOSE WITH CARE.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[550px]">
            <div className="absolute -right-4 -top-4 h-28 w-28 border border-[#c9b89f]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e1d7]">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
                alt="Fashion and personal style"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f1ece5] px-7 py-5">
              <p className="font-serif text-2xl italic text-[#8d7557]">
                Less impulse. More intention.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#77716a]">
                A thoughtful wardrobe
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* INTRO */}
      <section id="our-approach" className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Our approach
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Progress begins with thoughtful choices.
            </h2>
          </div>

          <div className="max-w-[680px]">
            <p className="text-[15px] leading-8 text-[#716c65]">
              Sustainability is a broad and evolving subject. It involves
              materials, manufacturing, transportation, product use and
              what happens when an item is no longer needed.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#716c65]">
              We don't believe in making promises without evidence. Our
              approach is to encourage informed shopping, better garment
              care and honest conversations about the choices behind fashion.
            </p>
          </div>

        </div>
      </section>

      {/* EDITORIAL IMAGE */}
      <section className="px-4 sm:px-8 lg:px-12">
        <div className="relative mx-auto max-w-[1600px] overflow-hidden">
          <div className="relative h-[350px] sm:h-[470px] lg:h-[580px]">
            <img
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=2000&q=85"
              alt="Clothing and considered wardrobe choices"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e4d1b7]">
                A different way to think
              </p>
              <h2 className="mt-5 max-w-[850px] font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                Make every piece earn its place.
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
              The mindset
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              A few things worth remembering.
            </h2>
          </div>

          <p className="max-w-[370px] text-sm leading-7 text-[#817a71]">
            Small decisions can shape how we shop, care for our clothes
            and think about our wardrobes.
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

      {/* PRACTICAL ACTIONS */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">

          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
                Everyday actions
              </p>
              <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
                Care makes a difference.
              </h2>
              <p className="mt-6 max-w-[430px] text-sm leading-8 text-[#77716a]">
                A considered wardrobe isn't about having more. It's about
                understanding what you own and taking care of it.
              </p>
            </div>

            <div className="border-t border-[#d9d0c5]">
              {practices.map((item) => (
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

      {/* GARMENT CARE */}
      <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-20 lg:py-32">

        <div className="relative overflow-hidden bg-[#e8e0d5]">
          <img
            src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=85"
            alt="Clothing and wardrobe details"
            className="h-[360px] w-full object-cover sm:h-[480px]"
          />
        </div>

        <div className="max-w-[550px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
            Take care of your pieces
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
            Good care starts with the label.
          </h2>

          <p className="mt-6 text-sm leading-8 text-[#77716a]">
            Different fabrics need different care. Before washing or storing
            a garment, check its care label and follow the instructions
            provided for that particular product.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-[#77716a]">
            <li className="border-b border-[#e2dbd1] pb-4">
              <span className="mr-3 text-[#a1845f]">01</span>
              Read the garment care instructions.
            </li>
            <li className="border-b border-[#e2dbd1] pb-4">
              <span className="mr-3 text-[#a1845f]">02</span>
              Use suitable washing and drying methods.
            </li>
            <li className="border-b border-[#e2dbd1] pb-4">
              <span className="mr-3 text-[#a1845f]">03</span>
              Store clothing according to its fabric and construction.
            </li>
          </ul>

          <a
            href="/shopping-guide"
            className="mt-9 inline-flex items-center gap-6 border border-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#24221f] hover:text-white"
          >
            Explore shopping guide <span>↗</span>
          </a>
        </div>

      </section>

      {/* TRANSPARENCY */}
      <section className="bg-[#f1ede7] px-6 py-24 sm:px-10 lg:py-28">
        <div className="mx-auto max-w-[900px] text-center">

          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
            Honest by intention
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
            Transparency over empty promises.
          </h2>

          <p className="mx-auto mt-7 max-w-[660px] text-sm leading-8 text-[#77716a]">
            We want customers to have clear product information and
            realistic expectations. Any future material, sourcing or
            environmental claims should be supported by specific,
            verifiable information rather than broad labels.
          </p>

          <a
            href="/authenticity"
            className="mt-9 inline-flex items-center gap-6 border border-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#24221f] hover:text-white"
          >
            Our authenticity approach <span>↗</span>
          </a>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#24221f] px-6 py-24 text-center text-[#fbf9f6] sm:px-10 lg:py-32">

        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c1a47e]">
          Keep the conversation going
        </p>

        <h2 className="mx-auto mt-6 max-w-[820px] font-serif text-4xl leading-tight sm:text-6xl">
          Better choices begin with better questions.
        </h2>

        <p className="mx-auto mt-7 max-w-[470px] text-sm leading-8 text-[#bcb5ac]">
          Have a suggestion or a question about our products and approach?
          We'd like to hear from you.
        </p>

        <a
          href={`mailto:${email}?subject=${encodeURIComponent("Sustainability enquiry - THREADRARE")}`}
          className="mt-10 inline-flex items-center gap-8 bg-[#c1a47e] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#24221f] transition hover:bg-[#e0c8a7]"
        >
          Contact our team <span className="text-base">↗</span>
        </a>

        <p className="mt-6 text-xs text-[#a9a198]">{email}</p>
      </section>

    </main>
  );
}
