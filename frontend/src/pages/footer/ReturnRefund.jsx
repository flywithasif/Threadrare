import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Wallet, ShieldCheck, Sparkles, Clock3, CreditCard,
  Banknote, RefreshCw, FileText, Headphones, CheckCircle2,
  ArrowRight, ArrowUpRight, ChevronDown, CircleHelp,
  PackageCheck, AlertCircle, ReceiptText
} from "lucide-react";

const sections = [
  {
    id: "eligibility",
    number: "01",
    title: "Refund eligibility",
    icon: ShieldCheck,
    intro: "Refund requests are reviewed according to the order details, product condition and applicable return or cancellation conditions.",
    points: [
      "A refund may be considered when a return or cancellation request is accepted under the applicable policy.",
      "Damaged, defective or incorrectly supplied products are reviewed based on the details shared by the customer.",
      "The order reference and relevant purchase information should be available when raising a request.",
      "Product-specific return restrictions and conditions may apply.",
      "Applicable consumer rights remain unaffected by this policy."
    ]
  },
  {
    id: "prepaid",
    number: "02",
    title: "Prepaid order refunds",
    icon: CreditCard,
    intro: "For eligible prepaid orders, approved refunds are generally handled through the original payment method wherever supported.",
    points: [
      "The refund process starts after the relevant request has been reviewed and approved.",
      "The payment provider may require additional processing time before the amount appears in your account.",
      "The refunded amount will be determined by the approved order adjustment or cancellation.",
      "Customers should retain their original payment confirmation for reference.",
      "If a refund is not visible within the communicated period, contact support with the order reference."
    ]
  },
  {
    id: "cod",
    number: "03",
    title: "Cash on Delivery refunds",
    icon: Banknote,
    intro: "For eligible Cash on Delivery orders, the support team may request suitable payment details through an appropriate secure process.",
    points: [
      "Contact customer support with your order reference and approved request details.",
      "Additional bank or UPI information may be requested where required for processing.",
      "Share payment details only through the designated and appropriate support channel.",
      "The refund process begins after the request and required information have been reviewed.",
      "The time taken for the amount to reflect may depend on the relevant financial institution."
    ]
  },
  {
    id: "cancellation",
    number: "04",
    title: "Refunds after order cancellation",
    icon: PackageCheck,
    intro: "When an order cancellation is accepted and a payment has already been collected, the applicable refund process will be initiated.",
    points: [
      "Cancellation availability depends on the order fulfilment and dispatch status.",
      "An accepted cancellation involving a completed payment may qualify for a refund.",
      "The refund amount will reflect the applicable approved cancellation and order adjustments.",
      "The refund will be handled through the supported payment process.",
      "Any cancellation charge must comply with applicable law."
    ]
  },
  {
    id: "processing",
    number: "05",
    title: "Refund processing and timelines",
    icon: Clock3,
    intro: "Refund processing and the time taken for funds to appear can vary depending on the payment method and financial institution.",
    points: [
      "A refund is initiated after the relevant request has been approved.",
      "Payment gateways, banks and other financial institutions may have their own processing timelines.",
      "A refund initiation confirmation does not always mean the amount has immediately appeared in your account.",
      "Please allow the relevant payment provider time to complete the transaction.",
      "Contact support if the refund remains uncredited beyond the communicated timeline."
    ]
  },
  {
    id: "partial",
    number: "06",
    title: "Partial refunds and order adjustments",
    icon: ReceiptText,
    intro: "Where only part of an order is eligible for a refund, the amount will be determined by the approved request and applicable order adjustments.",
    points: [
      "Refund amounts may differ where only selected items from an order are approved.",
      "Any applicable discount or promotional adjustment may be considered in calculating the amount.",
      "The final approved refund amount will be communicated through the available support channel.",
      "Customers may contact support if they need clarification about an adjustment."
    ]
  },
  {
    id: "failed",
    number: "07",
    title: "Failed, pending or delayed refunds",
    icon: RefreshCw,
    intro: "If a refund appears delayed or a payment reversal is not visible, the transaction can be reviewed using the available payment details.",
    points: [
      "Check your original payment account and transaction history.",
      "Keep the order reference and original payment confirmation ready.",
      "Contact support if the refund has not appeared within the communicated period.",
      "Where available, share the refund reference or payment transaction reference.",
      "The team can guide you on the next steps after reviewing the transaction."
    ]
  },
  {
    id: "support",
    number: "08",
    title: "Refund assistance",
    icon: Headphones,
    intro: "Our customer support channel is the right place to ask questions about an approved or pending refund.",
    points: [
      "Share your order reference and registered contact details.",
      "Mention whether the order was prepaid or Cash on Delivery.",
      "Explain the refund issue and include relevant payment details where appropriate.",
      "Keep any support ticket or communication reference for future follow-up."
    ]
  }
];

const contents = [
  ["eligibility", "Refund eligibility"],
  ["prepaid", "Prepaid refunds"],
  ["cod", "Cash on Delivery"],
  ["cancellation", "Order cancellation"],
  ["processing", "Processing timelines"],
  ["partial", "Partial refunds"],
  ["failed", "Delayed refunds"],
  ["support", "Refund assistance"],
  ["faqs", "Frequently asked questions"]
];

const faqs = [
  {
    q: "How will I receive my refund?",
    a: "Approved prepaid refunds are generally handled through the original payment method wherever supported. For eligible Cash on Delivery orders, additional payment details may be requested through an appropriate process."
  },
  {
    q: "When will my refund be credited?",
    a: "The time taken depends on the payment gateway, bank or financial institution. Refund initiation and final credit to your account may happen at different times."
  },
  {
    q: "What should I do if my refund is delayed?",
    a: "Keep your order reference and original payment confirmation ready and contact customer support. The team can review the available refund information."
  },
  {
    q: "Can I get a refund for a cancelled order?",
    a: "If your cancellation request is accepted and payment has already been collected, the applicable refund process will be initiated."
  },
  {
    q: "Are partial refunds possible?",
    a: "Where only selected items or part of an order qualify for a refund, the approved amount will be determined after reviewing the applicable order adjustments."
  },
  {
    q: "What information should I share with support?",
    a: "Share your order reference, registered contact details, payment method and a brief description of the refund issue. Do not share passwords, OTPs or confidential banking credentials."
  }
];

export default function ReturnRefund() {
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
            <span className="font-semibold">Return & Refund Policy</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <Wallet size={17} className="text-[#a88a63}"/>
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">REFUNDS & PAYMENT PROTECTION</span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(48px,7.5vw,105px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Your money,
                <br/>
                <span className="font-serif font-normal italic text-[#a88a63]">our responsibility.</span>
              </h1>

              <p className="mt-8 max-w-[690px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                Every purchase deserves clarity. Understand how eligible refunds, payment reversals, cancellations and refund requests are handled at THREADRARE.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#refund-information" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                  UNDERSTAND REFUNDS <ArrowRight size={16}/>
                </a>
                <Link to="/contact" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-[0.08em] transition hover:border-[#a88a63]">
                  GET ASSISTANCE <Headphones size={16}/>
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]"><ShieldCheck size={17} className="text-[#a88a63]"/> Clear refund information</div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]"><Wallet size={17} className="text-[#a88a63]"/> Payment clarity</div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE PROMISE</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">Clarity at every step.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]"><Sparkles size={26}/></span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm"><Wallet size={25}/></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold">Your refund, our care</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">A clear and guided process</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#71977e]"/>
                </div>
                {[
                  ["01","Request review"],
                  ["02","Refund approval"],
                  ["03","Payment processing"]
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
                  <b className="block text-[12px]">Need refund assistance?</b>
                  <small className="mt-1 block text-[10px] text-[#898177]">Our support page is just a step away.</small>
                </span>
                <ArrowUpRight size={17} className="text-[#a88a63]"/>
              </Link>

              <div className="absolute -bottom-5 left-7 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_35px_rgba(30,25,20,0.12)] sm:left-12">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5eee6] text-[#a88a63]"><Sparkles size={17}/></span>
                <span className="text-[11px] font-semibold text-[#49443e]">Thoughtful service. Clear answers.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [FileText,"Simple information","Understand how refund requests are reviewed."],
            [RefreshCw,"Guided processing","Know what happens after an approval."],
            [ShieldCheck,"Payment clarity","Understand the available payment reversal process."]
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

      {/* POLICY INFORMATION */}
      <section id="refund-information" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 max-w-[700px]">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">REFUND INFORMATION</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Everything you need
              <br/><span className="italic text-[#a88a63]">to know.</span>
            </h2>
            <p className="mt-5 text-[12px] leading-7 text-[#817a71]">
              Review the information below to understand refund eligibility, payment methods, processing and support.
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
                    ["Cancellation & Returns","/policies/cancellation-returns"],
                    ["Order Cancellation Policy","/policies/order-cancellation"],
                    ["Payment & Security","/policies/payment-security"],
                    ["Terms & Conditions","/policies/terms"]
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

      {/* REFUND PROCESS */}
      <section className="border-y border-[#e9e1d7] bg-[#f5efe8] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">HOW IT WORKS</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">A clear path to <span className="italic text-[#a88a63]">your refund.</span></h2>
            <p className="mt-3 text-[11px] text-[#817a71]">A simple overview of the refund request journey.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [FileText,"01","Raise a request","Share your order reference and the reason for your request."],
              [ShieldCheck,"02","Request review","The relevant order and request details are reviewed."],
              [CheckCircle2,"03","Approval","The applicable refund amount and next steps are confirmed."],
              [Wallet,"04","Payment processing","The approved refund is processed through the supported method."]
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

      {/* PAYMENT NOTE */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1250px] gap-5 md:grid-cols-2">
          <div className="rounded-[20px] border border-[#ead9c8] bg-[#faf4ed] p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#a88a63]"><ShieldCheck size={21}/></span>
            <h3 className="mt-5 font-serif text-2xl">Keep your payment details safe</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">Only share information needed for your refund through the appropriate support channel. Never share your password, card PIN, CVV or OTP with anyone.</p>
            <Link to="/policies/payment-security" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">PAYMENT & SECURITY <ArrowRight size={13}/></Link>
          </div>
          <div className="rounded-[20px] border border-[#e8e1d8] bg-white p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f0e9] text-[#a88a63]"><Clock3 size={21}/></span>
            <h3 className="mt-5 font-serif text-2xl">Need a refund update?</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">Keep your order reference and payment confirmation ready. Our customer support team can guide you on the next steps.</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">CONTACT SUPPORT <ArrowRight size={13}/></Link>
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
            <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-[#817a71]">Find answers to common questions about refunds and payment reversals.</p>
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
              Every payment deserves
              <br/>a clear answer.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">Get in touch with THREADRARE for help with your refund or payment query.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">CONTACT SUPPORT <ArrowRight size={14}/></Link>
            <Link to="/policies/cancellation-returns" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">RETURNS POLICY <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
