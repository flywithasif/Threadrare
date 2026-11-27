import React from "react";
import { Link } from "react-router-dom";

const checks = [
  {
    number: "01",
    title: "Shop through our official website",
    description:
      "Always begin with the official THREADRARE website. Check the website address carefully before placing an order.",
  },
  {
    number: "02",
    title: "Keep your order confirmation",
    description:
      "Your order confirmation and purchase details help us identify your transaction and assist with product-related questions.",
  },
  {
    number: "03",
    title: "Review the product details",
    description:
      "Compare the item received with the product name, description, images and other details shown on your order.",
  },
  {
    number: "04",
    title: "Contact us if something feels wrong",
    description:
      "If you notice an unexpected difference or have concerns about an item, contact our support team with your order details.",
  },
];

export default function Authenticity() {
  const email = "info@threadrare.com";

  return (
    <main className="bg-[#fbf9f6] text-[#24221f]">
      {/* HERO */}
      <section className="border-b border-[#e9e3da]">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_0.85fr] lg:px-20 lg:py-28">
          <div className="max-w-[690px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#a1845f]">
              The THREADRARE standard
            </p>

            <h1 className="mt-7 font-serif text-[clamp(3.4rem,7vw,6.7rem)] leading-[0.98] tracking-[-0.055em]">
              Authenticity
              <br />
              <span className="italic text-[#a1845f]">matters.</span>
            </h1>

            <p className="mt-8 max-w-[480px] text-sm leading-8 text-[#77716a] sm:text-[15px]">
              Confidence in what you shop is important. We want every
              THREADRARE customer to feel informed, comfortable and supported
              throughout their shopping experience.
            </p>

            <a
              href={`mailto:${email}?subject=${encodeURIComponent("Product authenticity enquiry")}`}
              className="mt-9 inline-flex items-center gap-8 bg-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.19em] text-white transition hover:bg-[#a1845f]"
            >
              Contact our team <span className="text-base">↗</span>
            </a>
          </div>

          <div className="relative mx-auto w-full max-w-[520px]">
            <div className="absolute -right-4 -top-4 h-24 w-24 border border-[#c9b89f]" />
            <div className="relative aspect-[4/5] overflow-hidden bg-[#e9e1d7]">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85"
                alt="Fashion editorial showing clothing details"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-[#f1ece5] px-7 py-5">
              <p className="font-serif text-2xl italic text-[#8d7557]">
                Know what you wear.
              </p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#77716a]">
                Shop with confidence
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Our commitment
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Trust is part of the experience.
            </h2>
          </div>

          <div className="max-w-[700px]">
            <p className="text-[15px] leading-8 text-[#716c65]">
              At THREADRARE, we believe shopping should feel straightforward.
              Product information, order communication and customer support
              should help you make informed decisions.
            </p>
            <p className="mt-6 text-[15px] leading-8 text-[#716c65]">
              If an item you receive appears different from what you ordered,
              or you have a concern about its authenticity, we encourage you
              to reach out. Our team can review the information you provide
              and guide you through the next steps.
            </p>
          </div>
        </div>
      </section>

      {/* VERIFICATION GUIDE */}
      <section className="bg-[#f1ede7]">
        <div className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-20 lg:py-28">
          <div className="max-w-[650px]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              A simple guide
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              A few things to check.
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#77716a]">
              Keep these simple checks in mind when shopping and receiving
              your THREADRARE order.
            </p>
          </div>

          <div className="mt-14 grid gap-0 border-t border-[#d9d0c5] md:grid-cols-2">
            {checks.map((item) => (
              <article
                key={item.number}
                className="border-b border-[#d9d0c5] py-9 md:pr-12 md:odd:border-r md:odd:pr-12 md:even:pl-12"
              >
                <span className="text-[11px] tracking-[0.2em] text-[#a1845f]">
                  {item.number}
                </span>
                <h3 className="mt-5 font-serif text-2xl">{item.title}</h3>
                <p className="mt-4 max-w-[460px] text-[13px] leading-7 text-[#817a71]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONCERN SECTION */}
      <section className="mx-auto grid max-w-[1440px] gap-12 px-6 py-24 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-20 lg:py-32">
        <div className="relative overflow-hidden bg-[#e8e0d5]">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
            alt="Clothing store interior"
            className="h-[360px] w-full object-cover sm:h-[480px]"
          />
        </div>

        <div className="max-w-[560px]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
            Need assistance?
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
            Something doesn't look right?
          </h2>
          <p className="mt-6 text-sm leading-8 text-[#77716a]">
            If you have a concern about a product you purchased from
            THREADRARE, please share the details with us. Our team will review
            your enquiry and help you understand the available next steps.
          </p>

          <div className="mt-8 border-l border-[#b79a75] pl-5">
            <p className="text-xs font-semibold uppercase tracking-[0.15em]">
              Helpful information to include
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#77716a]">
              <li>• Your order number</li>
              <li>• Product name or description</li>
              <li>• Clear photographs, if relevant</li>
              <li>• A short explanation of your concern</li>
            </ul>
          </div>

          <a
            href={`mailto:${email}?subject=${encodeURIComponent("Authenticity concern - THREADRARE")}`}
            className="mt-9 inline-flex items-center gap-6 border border-[#24221f] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-[#24221f] hover:text-white"
          >
            Email customer support <span>↗</span>
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#e9e3da] bg-[#f6f2ec]">
        <div className="mx-auto max-w-[1000px] px-6 py-24 sm:px-10 lg:py-28">
          <div className="text-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845f]">
              Good to know
            </p>
            <h2 className="mt-5 font-serif text-4xl sm:text-5xl">
              Authenticity questions.
            </h2>
          </div>

          <div className="mt-14 border-t border-[#ddd5ca]">
            {[
              {
                q: "How can I raise an authenticity concern?",
                a: "Email info@threadrare.com with your order number, product details and any relevant photographs. Our team will review your enquiry.",
              },
              {
                q: "What if the product I receive looks different?",
                a: "Please contact our support team and explain what appears different. Include photographs and your order details so we can understand the issue.",
              },
              {
                q: "What information should I keep after ordering?",
                a: "Keep your order confirmation, order number and product details. These can help our team assist you if you have a question later.",
              },
              {
                q: "Where can I get help with my order?",
                a: "You can reach our customer support team at info@threadrare.com for assistance with product and order-related enquiries.",
              },
            ].map((item, index) => (
              <details
                key={item.q}
                className="group border-b border-[#ddd5ca] py-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-lg sm:text-xl">
                  <span>{item.q}</span>
                  <span className="text-xl text-[#a1845f] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-[760px] pt-5 text-sm leading-8 text-[#77716a]">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#24221f] px-6 py-24 text-center text-[#fbf9f6] sm:px-10 lg:py-28">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c1a47e]">
          Here when you need us
        </p>
        <h2 className="mx-auto mt-6 max-w-[760px] font-serif text-4xl leading-tight sm:text-6xl">
          Shop with confidence. We're here to help.
        </h2>
        <p className="mx-auto mt-6 max-w-[440px] text-sm leading-8 text-[#bcb5ac]">
          Have a question about a product or your order? Get in touch with
          the THREADRARE team.
        </p>
        <a
          href={`mailto:${email}?subject=${encodeURIComponent("THREADRARE customer enquiry")}`}
          className="mt-9 inline-flex items-center gap-7 bg-[#c1a47e] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#24221f] transition hover:bg-[#e0c8a7]"
        >
          Contact us <span className="text-base">↗</span>
        </a>
        <p className="mt-6 text-xs text-[#a9a198]">{email}</p>
      </section>
    </main>
  );
}
