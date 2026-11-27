import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Sparkles, PackageCheck, Headphones,
  FileText, CreditCard, Truck, RefreshCw, LockKeyhole,
  Scale, ChevronDown, ArrowRight, ArrowUpRight,
  CheckCircle2, CircleHelp, ShoppingBag, UserRound
} from "lucide-react";

const sections = [
  {
    id: "acceptance",
    number: "01",
    title: "Acceptance of terms",
    icon: ShieldCheck,
    intro: "By accessing or using the THREADRARE website, you agree to these terms and the policies that apply to your shopping experience.",
    points: [
      "Please read these terms before using the website or placing an order.",
      "Your continued use of the website indicates your acceptance of the applicable terms.",
      "If you do not agree with these terms, please discontinue use of the website.",
      "Additional terms may apply to specific services, promotions or features."
    ]
  },
  {
    id: "account",
    number: "02",
    title: "Your account",
    icon: UserRound,
    intro: "Your account helps you manage your personal details, orders and shopping preferences.",
    points: [
      "Provide accurate and up-to-date information when creating an account.",
      "Keep your login credentials confidential and secure.",
      "Notify the appropriate support channel if you suspect unauthorised account activity.",
      "You are responsible for activity carried out through your account, subject to applicable law."
    ]
  },
  {
    id: "products",
    number: "03",
    title: "Products and information",
    icon: ShoppingBag,
    intro: "We aim to present product descriptions, images and details as clearly as possible.",
    points: [
      "Product colours and appearance may vary slightly depending on screen settings and display devices.",
      "Product descriptions, sizes, materials and other specifications should be reviewed before purchase.",
      "Product availability may change without prior notice.",
      "Please refer to the individual product listing for the most relevant product information."
    ]
  },
  {
    id: "pricing",
    number: "04",
    title: "Pricing and payments",
    icon: CreditCard,
    intro: "The price and payment information displayed during checkout will form the basis of your purchase.",
    points: [
      "Review the final order value, applicable charges and delivery details before confirming payment.",
      "Payment transactions may be processed through third-party payment providers.",
      "Orders may require payment verification or additional review where appropriate.",
      "Any displayed offer or promotional price is subject to its stated conditions."
    ]
  },
  {
    id: "orders",
    number: "05",
    title: "Orders and confirmation",
    icon: PackageCheck,
    intro: "Placing an order is a request to purchase the selected products under the applicable conditions.",
    points: [
      "Review your product selection, quantities and delivery details before submitting an order.",
      "An order confirmation message does not necessarily mean that dispatch has occurred.",
      "We may contact you if additional information or verification is needed.",
      "If an order cannot be fulfilled, the applicable resolution will be communicated through the available contact channel."
    ]
  },
  {
    id: "shipping",
    number: "06",
    title: "Shipping and delivery",
    icon: Truck,
    intro: "Delivery timelines and service availability depend on the destination and fulfilment arrangements.",
    points: [
      "Enter a complete and accurate delivery address and contact number.",
      "Estimated delivery dates are indicative and may change due to operational circumstances.",
      "Tracking information will be shared when available for the order.",
      "Please review the Shipping & Delivery Policy for additional information."
    ]
  },
  {
    id: "returns",
    number: "07",
    title: "Returns, refunds and cancellation",
    icon: RefreshCw,
    intro: "Requests involving returns, refunds or cancellation are handled under the applicable policy and product conditions.",
    points: [
      "Check the product-specific return eligibility before placing an order.",
      "Raise any request through the designated customer support channel.",
      "Keep your order reference and relevant product information available.",
      "Read the Cancellation & Returns and Return & Refund policies for the applicable process."
    ]
  },
  {
    id: "intellectual-property",
    number: "08",
    title: "Intellectual property",
    icon: FileText,
    intro: "Website content and brand assets are presented for your personal, lawful use.",
    points: [
      "Website text, graphics, logos, layouts and other materials may be protected by intellectual property laws.",
      "Do not reproduce, distribute or commercially exploit website materials without appropriate permission.",
      "Product images and brand elements remain subject to their respective ownership rights."
    ]
  },
  {
    id: "responsible-use",
    number: "09",
    title: "Responsible website use",
    icon: LockKeyhole,
    intro: "We want THREADRARE to remain a safe and reliable place to discover and shop.",
    points: [
      "Do not misuse the website or attempt unauthorised access to its systems.",
      "Do not submit misleading, fraudulent or unlawful information.",
      "Do not interfere with website operations, security or availability.",
      "Do not use the website in a way that infringes the rights of others."
    ]
  },
  {
    id: "liability",
    number: "10",
    title: "Limitations and applicable law",
    icon: Scale,
    intro: "The website and its services are provided subject to applicable laws and the conditions governing each service.",
    points: [
      "Nothing in these terms is intended to exclude rights that cannot legally be excluded.",
      "Service availability may be affected by maintenance, technical issues or circumstances beyond reasonable control.",
      "Any limitation of liability will apply only to the extent permitted by applicable law.",
      "The governing law and jurisdiction must be confirmed in the final approved business terms."
    ]
  },
  {
    id: "changes",
    number: "11",
    title: "Changes to these terms",
    icon: RefreshCw,
    intro: "These terms may be updated as the website, services or applicable requirements evolve.",
    points: [
      "The latest published version should be reviewed before using the website.",
      "Material changes may be communicated through an appropriate website notice.",
      "The effective date should be updated whenever a revised version is published."
    ]
  }
];

const faqs = [
  {
    q: "Do I need an account to shop on THREADRARE?",
    a: "Account requirements may vary depending on the shopping and checkout features available on the website. Follow the instructions displayed during checkout."
  },
  {
    q: "When is my order considered confirmed?",
    a: "You should refer to the order confirmation communication and order details shown after checkout. Payment verification or fulfilment checks may still apply."
  },
  {
    q: "Can product images look different from the actual product?",
    a: "Slight differences may occur because of screen settings, lighting and display characteristics. Refer to the product description and specifications before purchasing."
  },
  {
    q: "Where can I read the return and refund conditions?",
    a: "Please visit the Cancellation & Returns and Return & Refund Policy pages for the applicable eligibility and request process."
  },
  {
    q: "How can I get help with an order?",
    a: "Use the Contact & Support page or raise a support request with your order reference and a clear description of your concern."
  }
];

const contents = [
  ["acceptance", "Acceptance of terms"],
  ["account", "Your account"],
  ["products", "Products & information"],
  ["pricing", "Pricing & payments"],
  ["orders", "Orders & confirmation"],
  ["shipping", "Shipping & delivery"],
  ["returns", "Returns & refunds"],
  ["intellectual-property", "Intellectual property"],
  ["responsible-use", "Responsible use"],
  ["liability", "Liability & applicable law"],
  ["changes", "Changes to these terms"],
  ["frequently-asked", "Frequently asked questions"]
];

export default function TermsConditions() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-[#fbf9f6] text-[#211f1c]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e1d7] bg-[#f5efe8]">
        <div className="pointer-events-none absolute -right-32 -top-48 h-[550px] w-[550px] rounded-full border border-[#e6d8c8]" />
        <div className="pointer-events-none absolute -right-10 -top-36 h-[390px] w-[390px] rounded-full border border-[#e6d8c8]" />

        <div className="relative mx-auto max-w-[1700px] px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          <div className="mb-12 flex items-center gap-3 text-[11px]">
            <Link to="/" className="text-[#898177] transition hover:text-[#211f1c]">Home</Link>
            <span className="text-[#b6aa9c]">/</span>
            <span className="font-semibold">Terms & Conditions</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <ShieldCheck size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">
                  THE THREADRARE STANDARD
                </span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(48px,7.5vw,105px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Clear terms.
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">Better experiences.</span>
              </h1>

              <p className="mt-8 max-w-[690px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                A thoughtful shopping experience starts with clarity. Explore the terms that explain how to use THREADRARE, place orders and enjoy our services.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#terms-information" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                  EXPLORE THE TERMS <ArrowRight size={16}/>
                </a>
                <Link to="/contact" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-[0.08em] transition hover:border-[#a88a63]">
                  GET ASSISTANCE <Headphones size={16}/>
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <ShieldCheck size={17} className="text-[#a88a63]"/> Clear information
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <FileText size={17} className="text-[#a88a63]"/> Transparent policies
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE PROMISE</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">Clarity, at every step.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]">
                  <Sparkles size={26}/>
                </span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm"><PackageCheck size={25}/></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold">Your order, your confidence</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">Understand the shopping journey</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#71977e]"/>
                </div>
                {[
                  ["01","Explore the terms"],
                  ["02","Understand your purchase"],
                  ["03","Shop with confidence"]
                ].map(([n,label]) => (
                  <div key={n} className="flex items-center gap-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4d5c5] bg-white text-[10px] font-semibold text-[#a88a63]">{n}</span>
                    <span className="text-[12px] font-medium text-[#615c55]">{label}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="mt-6 flex items-center gap-4 rounded-[20px] border border-[#ebe3d9] p-4 transition hover:bg-[#faf7f3]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5eee6] text-[#a88a63]"><Headphones size={21}/></span>
                <span className="min-w-0 flex-1">
                  <b className="block text-[12px]">Need a little help?</b>
                  <small className="mt-1 block text-[10px] text-[#898177]">Our contact page is here for you.</small>
                </span>
                <ArrowUpRight size={17} className="text-[#a88a63]"/>
              </Link>

              <div className="absolute -bottom-5 left-7 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_35px_rgba(30,25,20,0.12)] sm:left-12">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5eee6] text-[#a88a63]"><Sparkles size={17}/></span>
                <span className="text-[11px] font-semibold text-[#49443e]">Thoughtfully made. Clearly explained.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [FileText,"Straightforward information","Understand the terms that apply to your shopping experience."],
            [PackageCheck,"A guided experience","Find relevant information about orders and services."],
            [ShieldCheck,"Clarity and confidence","Know where to find the policies that support your purchase."]
          ].map(([Icon,title,desc]) => (
            <div key={title} className="flex gap-5 py-8 md:px-7 md:py-10 first:md:pl-0 last:md:pr-0">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f6efe8] text-[#a88a63]"><Icon size={24} strokeWidth={1.6}/></span>
              <div>
                <h3 className="text-[14px] font-semibold">{title}</h3>
                <p className="mt-2 max-w-[300px] text-[12px] leading-7 text-[#898177]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section id="terms-information" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 max-w-[700px]">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">LEGAL INFORMATION</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Everything you need
              <br/><span className="italic text-[#a88a63]">to know.</span>
            </h2>
            <p className="mt-5 text-[12px] leading-7 text-[#817a71]">
              Please review the following information carefully. These sections provide a general overview of the terms governing the use of the THREADRARE website and its services.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[245px_minmax(0,1fr)] xl:gap-12">
            <aside className="top-8 rounded-[20px] border border-[#e9e1d7] bg-white p-5 lg:sticky">
              <p className="mb-5 text-[8px] font-bold tracking-[0.22em] text-[#a88a63]">ON THIS PAGE</p>
              <nav className="grid grid-cols-2 gap-x-3 gap-y-1 lg:grid-cols-1">
                {contents.map(([id,label],i) => (
                  <a key={id} href={`#${id}`} className="rounded-lg px-3 py-2.5 text-[10px] text-[#6f6961] transition hover:bg-[#f6f1eb] hover:text-[#a88a63]">
                    <span className="mr-2 text-[8px] text-[#b6a38d]">{String(i+1).padStart(2,"0")}</span>{label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 rounded-2xl bg-[#f7f2ec] p-4">
                <Headphones size={19} className="text-[#a88a63]"/>
                <h3 className="mt-3 text-[11px] font-semibold">Need assistance?</h3>
                <p className="mt-2 text-[10px] leading-5 text-[#817a71]">Our support page can help you find the right channel.</p>
                <Link to="/contact" className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">Contact us <ArrowRight size={12}/></Link>
              </div>
            </aside>

            <div className="min-w-0 space-y-5">
              {sections.map(({id,number,title,icon:Icon,intro,points}) => (
                <article id={id} key={id} className="scroll-mt-8 rounded-[20px] border border-[#e8e1d8] bg-white p-6 transition duration-300 hover:border-[#d5c2ac] sm:p-8 lg:p-9">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#f7f0e9] text-[#a88a63]"><Icon size={22} strokeWidth={1.6}/></span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[8px] font-bold tracking-[0.18em] text-[#a88a63]">{number}</span>
                        <span className="h-px w-7 bg-[#ddcdbb]"/>
                        <span className="text-[8px] tracking-[0.16em] text-[#aaa095]">THREADRARE TERMS</span>
                      </div>
                      <h3 className="font-serif text-[23px] tracking-[-0.035em] sm:text-[27px]">{title}</h3>
                      <p className="mt-3 text-[11px] leading-7 text-[#817a71] sm:text-[12px]">{intro}</p>
                      <ul className="mt-6 space-y-3">
                        {points.map((point,i) => (
                          <li key={i} className="flex items-start gap-3 text-[11px] leading-6 text-[#68635c]">
                            <CheckCircle2 size={14} className="mt-1 shrink-0 text-[#a88a63]"/>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              ))}

              <div className="rounded-[18px] border border-[#e8e1d8] bg-[#f5f0e9] p-6 sm:p-8">
                <p className="text-[8px] font-bold tracking-[0.2em] text-[#a88a63]">RELATED INFORMATION</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Cancellation & Returns","/policies/cancellation-returns"],
                    ["Shipping & Delivery","/policies/shipping"],
                    ["Return & Refund Policy","/policies/refund"],
                    ["Privacy Policy","/policies/privacy"]
                  ].map(([label,path]) => (
                    <Link key={path} to={path} className="flex items-center justify-between border border-[#e4dace] bg-white px-4 py-4 text-[10px] font-semibold transition hover:border-[#a88a63]">
                      {label}<ArrowUpRight size={14} className="text-[#a88a63]"/>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="border-y border-[#e9e1d7] bg-[#f5efe8] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">A BETTER WAY TO SHOP</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">A clear path to <span className="italic text-[#a88a63]">confidence.</span></h2>
            <p className="mt-3 text-[11px] text-[#817a71]">A few simple things to keep in mind when shopping with us.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [FileText,"01","Read the details","Review product information and relevant policies."],
              [ShoppingBag,"02","Make your selection","Check your chosen items and order details."],
              [ShieldCheck,"03","Review your order","Confirm the information shown during checkout."],
              [Headphones,"04","Reach out when needed","Contact support if you need assistance."]
            ].map(([Icon,n,title,desc]) => (
              <div key={n} className="rounded-[17px] border border-[#e4dace] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7f0e9] text-[#a88a63]"><Icon size={20}/></span>
                  <span className="text-[9px] text-[#b9a58e]">{n}</span>
                </div>
                <h3 className="mt-6 text-[12px] font-semibold">{title}</h3>
                <p className="mt-2 text-[10px] leading-6 text-[#898177]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="frequently-asked" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">GOOD TO KNOW</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Frequently asked
              <br/><span className="italic text-[#a88a63]">questions.</span>
            </h2>
            <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-[#817a71]">A few helpful answers about using the THREADRARE website and understanding our terms.</p>
            <div className="mt-8 rounded-[18px] bg-[#f5f0e9] p-6">
              <CircleHelp size={22} className="text-[#a88a63]"/>
              <h3 className="mt-4 text-[12px] font-semibold">Still have questions?</h3>
              <p className="mt-2 text-[10px] leading-6 text-[#817a71]">Get in touch with our team for assistance.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#211f1c] px-5 py-3 text-[9px] font-bold text-white transition hover:bg-[#a88a63]">CONTACT SUPPORT <ArrowRight size={13}/></Link>
            </div>
          </div>

          <div className="border-t border-[#e8e1d8]">
            {faqs.map((faq,i) => (
              <div key={faq.q} className="border-b border-[#e8e1d8]">
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between gap-5 py-6 text-left">
                  <span className="text-[12px] font-semibold sm:text-[13px]">{faq.q}</span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${openFaq === i ? "bg-[#211f1c] text-white" : "bg-[#f3efe9] text-[#77716b]"}`}>
                    <ChevronDown size={15} className={`transition-transform ${openFaq === i ? "rotate-180" : ""}`}/>
                  </span>
                </button>
                {openFaq === i && <p className="max-w-[650px] pb-6 pr-10 text-[11px] leading-7 text-[#817a71]">{faq.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT CTA */}
      <section className="bg-[#211f1c] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#c1a47e]">WE ARE HERE TO HELP</p>
            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Every question deserves
              <br/>a thoughtful response.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">Need help understanding something? Visit our support page and tell us how we can help.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">CONTACT SUPPORT <ArrowRight size={14}/></Link>
            <Link to="/faq" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">VISIT FAQs <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
