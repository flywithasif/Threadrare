import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Sparkles, PackageCheck, Headphones,
  RefreshCw, ClipboardList, Truck, Wallet,
  AlertCircle, CheckCircle2, ArrowRight, ArrowUpRight,
  ChevronDown, CircleHelp, Package, Clock3, FileText
} from "lucide-react";

const sections = [
  {
    id: "eligibility",
    number: "01",
    title: "Return eligibility",
    icon: ShieldCheck,
    intro: "Return requests are reviewed according to the product details, condition and applicable return conditions displayed at the time of purchase.",
    points: [
      "Review the product page for its applicable return or exchange conditions before purchasing.",
      "Products submitted for return should be kept in their original condition, with included accessories and packaging wherever applicable.",
      "Keep your order confirmation and order reference available when raising a request.",
      "The applicable return window and eligibility conditions must be confirmed in the final published store policy.",
      "Requests involving defective, damaged, incorrect or not-as-described products will be reviewed separately."
    ]
  },
  {
    id: "damaged",
    number: "02",
    title: "Damaged, defective or incorrect products",
    icon: Package,
    intro: "If your order arrives damaged, defective or different from what you ordered, please contact support with the relevant order information.",
    points: [
      "Contact customer support as soon as reasonably possible after receiving the product.",
      "Share your order reference and a clear description of the issue.",
      "Photographs or an opening video may help document the condition of the parcel and product.",
      "Keep the product, packaging and included items until the request has been reviewed.",
      "The support team will communicate the available next steps after reviewing the information."
    ]
  },
  {
    id: "request",
    number: "03",
    title: "How to request a return",
    icon: ClipboardList,
    intro: "The request process is designed to make it easier to share your concern and receive guidance.",
    points: [
      "Visit the customer support channel or the relevant account section when available.",
      "Provide your order reference and registered contact details.",
      "Select the relevant reason for your request and describe the issue clearly.",
      "Attach supporting photographs or other requested information.",
      "Wait for the review and follow the instructions communicated by the support team."
    ]
  },
  {
    id: "exchange",
    number: "04",
    title: "Replacement and exchange requests",
    icon: RefreshCw,
    intro: "Replacement or exchange requests depend on the nature of the issue, product availability and applicable conditions.",
    points: [
      "Clearly mention whether you are requesting a replacement, exchange or another available resolution.",
      "Availability of a replacement item may depend on current inventory.",
      "The support team will explain the available options after reviewing the request.",
      "Do not dispatch an item independently before receiving the relevant return instructions."
    ]
  },
  {
    id: "cancellation",
    number: "05",
    title: "Order cancellation",
    icon: PackageCheck,
    intro: "If you need to cancel an order, contact support as early as possible so its fulfilment status can be checked.",
    points: [
      "Cancellation requests should be submitted as soon as you decide not to proceed with an order.",
      "The ability to cancel may depend on whether the order has entered processing, packing or dispatch.",
      "Once an order has been handed to the delivery partner, cancellation may no longer be available through the normal process.",
      "If cancellation cannot be completed, the support team can explain the applicable next steps.",
      "Any approved cancellation and related payment reversal will be handled under the applicable refund conditions."
    ]
  },
  {
    id: "refund",
    number: "06",
    title: "Refunds after an approved request",
    icon: Wallet,
    intro: "Refunds are subject to review and approval under the applicable refund and payment conditions.",
    points: [
      "The refund process begins after the relevant request has been reviewed and approved.",
      "Where supported, prepaid refunds are handled through the applicable original payment method.",
      "For Cash on Delivery orders, additional payment details may be required through an appropriate secure process.",
      "The time taken for a refund to appear may depend on the payment provider and financial institution.",
      "Any applicable refund communication will be shared through the available customer contact channel."
    ]
  },
  {
    id: "exceptions",
    number: "07",
    title: "Special conditions and exceptions",
    icon: AlertCircle,
    intro: "Some products may have specific return or exchange conditions based on their nature and product listing.",
    points: [
      "Check the individual product listing for any clearly displayed non-returnable or special-condition notice.",
      "Personalised or made-to-order products may have different conditions.",
      "Products with hygiene, safety or other category-specific restrictions may require special handling.",
      "Such conditions do not remove any rights that customers may have under applicable law.",
      "Requests involving defective, damaged or incorrectly supplied items should be reviewed on their own facts."
    ]
  },
  {
    id: "support",
    number: "08",
    title: "Customer support and request updates",
    icon: Headphones,
    intro: "Clear communication helps customers understand what happens after a request is submitted.",
    points: [
      "Keep your order reference available when contacting support.",
      "Describe the issue clearly and provide the information requested for review.",
      "Keep any ticket or request reference shared by the support team.",
      "Use the designated support channel if you need an update on a pending request."
    ]
  }
];

const contents = [
  ["eligibility", "Return eligibility"],
  ["damaged", "Damaged products"],
  ["request", "Return process"],
  ["exchange", "Replacement & exchange"],
  ["cancellation", "Order cancellation"],
  ["refund", "Refund information"],
  ["exceptions", "Special conditions"],
  ["support", "Support & updates"],
  ["faqs", "Frequently asked questions"]
];

const faqs = [
  {
    q: "How do I request a return?",
    a: "Contact customer support with your order reference, registered contact details and the reason for your request. The team will review the information and explain the applicable next steps."
  },
  {
    q: "Can I cancel an order after placing it?",
    a: "Please contact support as early as possible. Cancellation availability depends on the current fulfilment and dispatch status of the order."
  },
  {
    q: "What should I do if my product arrives damaged?",
    a: "Keep the product and packaging, document the issue with clear photographs where possible, and contact support with your order reference."
  },
  {
    q: "Can I request an exchange instead of a return?",
    a: "You may communicate your preferred resolution when raising the request. Exchange availability depends on the product and applicable conditions."
  },
  {
    q: "When will my refund be processed?",
    a: "Refund processing follows the applicable review and approval process. The time taken for the amount to reflect depends on the payment provider and financial institution."
  },
  {
    q: "Are all products eligible for returns?",
    a: "Not necessarily. Product-specific conditions or restrictions may apply. Review the relevant product listing and the applicable policy before placing your order."
  }
];

export default function CancellationReturn() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-[#fbf9f6] text-[#211f1c]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e1d7] bg-[#f5efe8]">
        <div className="pointer-events-none absolute -right-32 -top-48 h-[550px] w-[550px] rounded-full border border-[#e6d8c8]"/>
        <div className="pointer-events-none absolute -right-10 -top-36 h-[390px] w-[390px] rounded-full border border-[#e6d8c8]"/>

        <div className="relative mx-auto max-w-[1700px] px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          <div className="mb-12 flex items-center gap-3 text-[11px]">
            <Link to="/" className="text-[#898177] hover:text-[#211f1c]">Home</Link>
            <span className="text-[#b6aa9c]">/</span>
            <span className="font-semibold">Cancellation & Returns</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <ShieldCheck size={17} className="text-[#a88a63]"/>
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">CUSTOMER CARE & PROTECTION</span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(48px,7.5vw,105px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Your peace
                <br/>
                <span className="font-serif font-normal italic text-[#a88a63]">matters to us.</span>
              </h1>

              <p className="mt-8 max-w-[690px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                Shopping should feel considered from discovery to delivery. Here is how to understand return requests, exchanges and order cancellations at THREADRARE.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#return-information" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                  UNDERSTAND THE PROCESS <ArrowRight size={16}/>
                </a>
                <Link to="/contact" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-[0.08em] transition hover:border-[#a88a63]">
                  GET ASSISTANCE <Headphones size={16}/>
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]"><ShieldCheck size={17} className="text-[#a88a63}"/> Clear policy information</div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]"><Headphones size={17} className="text-[#a88a63}"/> Customer assistance</div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE PROMISE</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">Here for you.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]"><Sparkles size={26}/></span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm"><PackageCheck size={25}/></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold">Your order, our care</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">Support throughout your request</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#71977e]"/>
                </div>
                {[
                  ["01","Raise your request"],
                  ["02","Share the details"],
                  ["03","Receive guidance"]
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
                  <small className="mt-1 block text-[10px] text-[#898177]">Our support page is just a step away.</small>
                </span>
                <ArrowUpRight size={17} className="text-[#a88a63}"/>
              </Link>

              <div className="absolute -bottom-5 left-7 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_35px_rgba(30,25,20,0.12)] sm:left-12">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5eee6] text-[#a88a63]"><Sparkles size={17}/></span>
                <span className="text-[11px] font-semibold text-[#49443e]">Little details. Thoughtful care.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [FileText,"Simple information","Understand the conditions before raising a request."],
            [PackageCheck,"Guided process","Know what information to share and what happens next."],
            [Wallet,"Refund clarity","Understand how approved refunds are handled."]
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
      <section id="return-information" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 max-w-[700px]">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">POLICY INFORMATION</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Everything you need
              <br/><span className="italic text-[#a88a63]">to know.</span>
            </h2>
            <p className="mt-5 text-[12px] leading-7 text-[#817a71]">
              Please review the information below before submitting a return, exchange or cancellation request. Product-specific conditions and applicable customer rights may also apply.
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
                <p className="mt-2 text-[10px] leading-5 text-[#817a71]">Talk to our customer support team.</p>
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
                        <span className="text-[8px] tracking-[0.16em] text-[#aaa095]">THREADRARE POLICY</span>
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
                <p className="text-[8px] font-bold tracking-[0.2em] text-[#a88a63]">RELATED POLICIES</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Return & Refund Policy","/policies/refund"],
                    ["Shipping & Delivery","/policies/shipping"],
                    ["Terms & Conditions","/policies/terms"],
                    ["Order Cancellation Policy","/policies/order-cancellation"]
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

      {/* PROCESS */}
      <section className="border-y border-[#e9e1d7] bg-[#f5efe8] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">HOW IT WORKS</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">A clear path to <span className="italic text-[#a88a63]">resolution.</span></h2>
            <p className="mt-3 text-[11px] text-[#817a71]">Here is how to get started when you need help with a purchase.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Headphones,"01","Get in touch","Contact support with your order reference and reason for the request."],
              [FileText,"02","Share information","Provide the relevant details and supporting information."],
              [PackageCheck,"03","Follow instructions","Follow the return or exchange instructions shared by the team."],
              [CheckCircle2,"04","Receive an update","The team will communicate the next steps after review."]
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

      {/* NOTE CARDS */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1250px] gap-5 md:grid-cols-2">
          <div className="rounded-[20px] border border-[#ead9c8] bg-[#faf4ed] p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#a88a63]"><AlertCircle size={21}/></span>
            <h3 className="mt-5 font-serif text-2xl">Before requesting a return</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">Review the product-specific conditions, keep the original packaging and have your order reference ready. This helps the support team understand your request.</p>
            <Link to="/shop" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">CONTINUE SHOPPING <ArrowRight size={13}/></Link>
          </div>
          <div className="rounded-[20px] border border-[#e8e1d8] bg-white p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f0e9] text-[#a88a63]"><Clock3 size={21}/></span>
            <h3 className="mt-5 font-serif text-2xl">Refund processing</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">Approved refunds are handled under the applicable payment and refund conditions. The time required for funds to appear may depend on your payment provider or bank.</p>
            <Link to="/policies/refund" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">READ REFUND POLICY <ArrowRight size={13}/></Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faqs" className="scroll-mt-8 border-t border-[#e9e1d7] bg-white px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">GOOD TO KNOW</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Frequently asked
              <br/><span className="italic text-[#a88a63]">questions.</span>
            </h2>
            <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-[#817a71]">Find helpful answers about returns, replacements, cancellations and refunds.</p>
            <div className="mt-8 rounded-[18px] bg-[#f5f0e9] p-6">
              <CircleHelp size={22} className="text-[#a88a63]"/>
              <h3 className="mt-4 text-[12px] font-semibold">Still have questions?</h3>
              <p className="mt-2 text-[10px] leading-6 text-[#817a71]">Reach out to our customer support team for assistance.</p>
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
              Every concern deserves
              <br/>a thoughtful response.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">Get in touch with THREADRARE for help with your order or return request.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">CONTACT SUPPORT <ArrowRight size={14}/></Link>
            <Link to="/account/track-order" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">TRACK YOUR ORDER <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
