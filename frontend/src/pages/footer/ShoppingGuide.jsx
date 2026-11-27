import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  Heart,
  ShoppingBag,
  CreditCard,
  PackageCheck,
  Truck,
  MapPin,
  CircleHelp,
  ShieldCheck,
  ChevronRight,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover your style",
    description:
      "Explore the THREADRARE collection and browse products to find pieces that match your personal style.",
  },
  {
    number: "02",
    icon: Heart,
    title: "Find your favourites",
    description:
      "Take a closer look at product details, images and available options before making your choice.",
  },
  {
    number: "03",
    icon: ShoppingBag,
    title: "Add to your bag",
    description:
      "Choose your preferred product options, add your selection to the shopping bag and review your items.",
  },
  {
    number: "04",
    icon: CreditCard,
    title: "Complete your order",
    description:
      "Continue to checkout, provide the required details and review your order before placing it.",
  },
  {
    number: "05",
    icon: PackageCheck,
    title: "Order confirmation",
    description:
      "After placing your order, keep your order details handy so you can refer to them whenever needed.",
  },
  {
    number: "06",
    icon: Truck,
    title: "Follow your order",
    description:
      "Use the Order Tracking page to check your order progress when tracking information is available.",
  },
];

const tips = [
  {
    title: "Explore before you choose",
    text: "Take time to browse the collection and compare the products that catch your eye.",
    icon: Search,
  },
  {
    title: "Review product details",
    text: "Read the available descriptions and check product options carefully before adding an item to your bag.",
    icon: ShieldCheck,
  },
  {
    title: "Check your order",
    text: "Review your selected items and the information entered at checkout before placing your order.",
    icon: PackageCheck,
  },
];

const faqs = [
  {
    question: "How do I start shopping on THREADRARE?",
    answer:
      "Visit the homepage, explore the available collections, open a product you like and follow the available shopping options.",
  },
  {
    question: "Can I save products for later?",
    answer:
      "You can use the wishlist feature where it is available to keep track of products you may want to revisit.",
  },
  {
    question: "How can I check my order status?",
    answer:
      "Visit our Order Tracking page and enter the order details requested there. Tracking updates depend on the availability of order information.",
  },
  {
    question: "Where can I get help with my order?",
    answer:
      "Visit our Contact page or use the available support options to get assistance with your shopping experience.",
  },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A88A63]">
        {eyebrow}
      </p>
      <h2 className="mt-5 font-serif text-4xl leading-tight tracking-tight text-[#29251F] sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-sm leading-8 text-[#77736B]">
          {description}
        </p>
      )}
    </div>
  );
}

export default function ShoppingGuide() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F6F1] text-[#29251F]">
      {/* HERO */}
      <section className="relative px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-24 lg:px-16">
        <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-[#A88A63]/[0.07] blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div>
              <div className="mb-8 inline-flex items-center gap-2 border border-[#A88A63]/40 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#8C704C]">
                <Sparkles size={13} />
                The THREADRARE shopping guide
              </div>

              <p className="text-xs font-medium uppercase tracking-[0.3em] text-[#A88A63]">
                A little guide to better shopping
              </p>

              <h1 className="mt-6 max-w-2xl font-serif text-5xl leading-[1.08] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">
                Your style.
                <br />
                Your choices.
                <br />
                <span className="italic text-[#A88A63]">Made simple.</span>
              </h1>

              <p className="mt-8 max-w-lg text-sm leading-8 text-[#77736B] sm:text-base">
                A thoughtful shopping experience starts with knowing where to
                look. Follow our simple guide to discover, choose and shop
                your favourites at THREADRARE.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/"
                  className="group inline-flex items-center gap-4 bg-[#29251F] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#A88A63]"
                >
                  Start exploring
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href="#shopping-steps"
                  className="inline-flex items-center gap-3 px-3 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5F5A50] hover:text-[#A88A63]"
                >
                  How it works
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[470px]">
              <div className="relative aspect-[4/4.6] overflow-hidden bg-[#EAE5DB]">
                <img
                  src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85"
                  alt="Elegant fashion boutique interior"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#201D19]/65 via-transparent to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-9">
                  <p className="text-[9px] uppercase tracking-[0.3em] text-[#D7BE9B]">
                    Discover. Choose. Enjoy.
                  </p>
                  <h2 className="mt-3 font-serif text-3xl italic sm:text-4xl">
                    Shopping, thoughtfully.
                  </h2>
                </div>
                <div className="absolute right-5 top-5 border border-white/50 bg-black/10 px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white backdrop-blur-sm">
                  THREADRARE
                </div>
              </div>

              <div className="absolute -bottom-5 -left-3 flex items-center gap-3 bg-[#29251F] px-5 py-4 text-white shadow-xl sm:-left-8 sm:px-7">
                <ShoppingBag size={20} className="text-[#C5A77D]" />
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#C5A77D]">
                    Your journey
                  </p>
                  <p className="mt-1 font-serif text-lg">Starts here.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SHOPPING STEPS */}
      <section
        id="shopping-steps"
        className="border-y border-[#E7E1D7] bg-[#F1EEE7] px-5 py-20 sm:px-8 sm:py-24 lg:px-16"
      >
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="The process"
            title={<>Six simple steps to <span className="italic text-[#A88A63]">your favourites.</span></>}
            description="From discovering something you love to keeping an eye on your order, here's how to navigate your THREADRARE shopping journey."
          />

          <div className="mt-16 grid gap-px bg-[#DDD6C9] sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  className="group relative bg-[#F1EEE7] px-7 py-9 transition-colors hover:bg-[#EAE5DB] sm:px-9 sm:py-10"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C8B69B] text-[#92744D] transition-colors group-hover:bg-[#29251F] group-hover:text-white">
                      <Icon size={20} strokeWidth={1.4} />
                    </div>
                    <span className="font-serif text-3xl text-[#C8BDAA]">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-8 font-serif text-2xl">{step.title}</h3>
                  <p className="mt-4 text-xs leading-7 text-[#77736B]">
                    {step.description}
                  </p>
                  <div className="mt-7 h-px w-10 bg-[#A88A63] transition-all group-hover:w-16" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SMART SHOPPING TIPS */}
      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="A few thoughtful tips"
            title={<>Shop with a little <span className="italic text-[#A88A63]">more confidence.</span></>}
            description="A few small checks can make your shopping experience smoother."
          />

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {tips.map((tip, index) => {
              const Icon = tip.icon;
              return (
                <div
                  key={tip.title}
                  className="border border-[#E5DED2] bg-white/40 p-7 sm:p-9"
                >
                  <span className="text-xs tracking-[0.2em] text-[#A88A63]">
                    0{index + 1}
                  </span>
                  <div className="mt-7 text-[#A88A63]">
                    <Icon size={25} strokeWidth={1.3} />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl">{tip.title}</h3>
                  <p className="mt-4 text-xs leading-7 text-[#77736B]">
                    {tip.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ORDER TRACKING */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl items-center gap-9 border border-[#E3DCCE] bg-[#EEEAE1] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:p-14">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A88A63]">
              After you order
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Wondering where your order is?
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#77736B]">
              Keep your order details ready and visit our tracking page to
              check your order progress whenever tracking information is
              available.
            </p>
          </div>
          <Link
            to="/track-order"
            className="inline-flex items-center justify-center gap-4 bg-[#29251F] px-7 py-4 text-[10px] font-semibold uppercase tracking-[0.17em] text-white transition hover:bg-[#A88A63]"
          >
            Track your order
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#E7E1D7] bg-[#F1EEE7] px-5 py-20 sm:px-8 sm:py-24 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A88A63]">
              Need a little help?
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Good questions.
              <br />
              <span className="italic text-[#A88A63]">Simple answers.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-8 text-[#77736B]">
              Find quick answers to some common questions about shopping
              with THREADRARE.
            </p>
            <Link
              to="/faq"
              className="mt-8 inline-flex items-center gap-3 border-b border-[#A88A63] pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5F5A50] hover:text-[#A88A63]"
            >
              Visit all FAQs
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="divide-y divide-[#DCD4C7] border-y border-[#DCD4C7]">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                  <span className="flex items-start gap-4">
                    <span className="pt-1 text-[10px] text-[#A88A63]">
                      0{index + 1}
                    </span>
                    <span className="font-serif text-lg sm:text-xl">
                      {faq.question}
                    </span>
                  </span>
                  <ChevronRight
                    size={18}
                    className="shrink-0 text-[#A88A63] transition-transform group-open:rotate-90"
                  />
                </summary>
                <p className="ml-8 mt-5 max-w-xl text-xs leading-7 text-[#77736B] sm:ml-9">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT CTA */}
      <section className="bg-[#29251F] px-5 py-20 text-center text-white sm:px-8 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#A88A63]/60 text-[#C7AA82]">
            <CircleHelp size={21} strokeWidth={1.3} />
          </div>
          <p className="mt-7 text-[10px] font-medium uppercase tracking-[0.3em] text-[#C7AA82]">
            We're here to help
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
            Need a hand with
            <br />
            <span className="italic text-[#C7AA82]">your shopping?</span>
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-white/60">
            Have a question or need assistance? Get in touch with the
            THREADRARE team.
          </p>
          <Link
            to="/contact"
            className="mt-9 inline-flex items-center gap-4 bg-[#B39770] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-[#29251F]"
          >
            Contact us
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
