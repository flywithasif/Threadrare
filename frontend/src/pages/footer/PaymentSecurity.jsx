import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, LockKeyhole, CreditCard, Smartphone,
  Wallet, CheckCircle2, ArrowRight, ArrowUpRight,
  ChevronDown, Headphones, AlertTriangle, Eye,
  Fingerprint, Globe, FileText, Sparkles
} from "lucide-react";

const topics = [
  {
    id: "payment-methods",
    number: "01",
    title: "Available payment methods",
    icon: CreditCard,
    intro: "Payment options shown during checkout are the methods currently made available for your order.",
    points: [
      "Available payment methods are displayed during the checkout process.",
      "Depending on availability, payment options may include UPI, debit cards, credit cards, net banking or other supported methods.",
      "Cash on Delivery may be offered for eligible orders and delivery locations.",
      "The final payable amount and applicable charges are displayed before you confirm your order.",
      "Payment method availability may vary depending on the order and payment provider."
    ]
  },
  {
    id: "secure-checkout",
    number: "02",
    title: "A careful checkout experience",
    icon: LockKeyhole,
    intro: "Always review the checkout details before authorising a payment.",
    points: [
      "Check that you are using the official THREADRARE website before entering payment information.",
      "Review your order summary, delivery details and total amount before proceeding.",
      "Complete payment only through the payment options presented during checkout.",
      "Follow the authentication instructions displayed by your bank or payment provider.",
      "Do not share your OTP, PIN, CVV or banking password with anyone."
    ]
  },
  {
    id: "payment-processing",
    number: "03",
    title: "Payment processing and confirmation",
    icon: Smartphone,
    intro: "Your payment status may take some time to update depending on the payment method and provider.",
    points: [
      "Wait for the payment process to complete before closing or refreshing the checkout page.",
      "A successful payment confirmation should be checked against your order status.",
      "If an amount is debited but the order status is unclear, avoid making repeated payments immediately.",
      "Keep your transaction reference or payment confirmation for support enquiries.",
      "Contact support if your payment and order status do not match."
    ]
  },
  {
    id: "failed-payments",
    number: "04",
    title: "Failed, pending or duplicate payments",
    icon: AlertTriangle,
    intro: "A delayed or unsuccessful payment response does not always mean that your money has been lost.",
    points: [
      "Check your bank or payment application for the transaction status.",
      "Keep the transaction reference, amount and approximate payment time available.",
      "If your amount was debited but the order was not confirmed, contact customer support.",
      "Do not share your full card number, CVV, PIN or OTP when reporting a payment issue.",
      "Any eligible reversal or refund is subject to payment-provider and bank processing."
    ]
  },
  {
    id: "refunds",
    number: "05",
    title: "Refunds and payment reversals",
    icon: Wallet,
    intro: "Approved refunds and payment reversals are handled according to the applicable refund conditions and payment-provider procedures.",
    points: [
      "Refund eligibility depends on the relevant order and return or cancellation conditions.",
      "Where supported, approved prepaid refunds are processed through the applicable original payment method.",
      "For Cash on Delivery orders, additional bank or UPI details may be requested through an appropriate secure process.",
      "The time taken for funds to reflect may vary by payment method, bank and payment provider.",
      "Contact support with your order reference if you need help understanding a refund update."
    ]
  },
  {
    id: "customer-safety",
    number: "06",
    title: "Protect your payment information",
    icon: Fingerprint,
    intro: "A few simple precautions can help protect your account and payment information while shopping online.",
    points: [
      "Never share your OTP, UPI PIN, ATM PIN, CVV or banking password with anyone.",
      "Do not approve an unexpected collect request or payment request.",
      "Avoid making payments using public or untrusted devices and networks.",
      "Be cautious of messages, calls or links asking you to disclose confidential payment information.",
      "If you notice suspicious activity, contact your bank or payment provider immediately."
    ]
  },
  {
    id: "privacy",
    number: "07",
    title: "Payment information and privacy",
    icon: Eye,
    intro: "Your payment information should be handled through the relevant payment process and applicable privacy practices.",
    points: [
      "Payment details may be processed by the payment provider selected during checkout.",
      "The information requested during a payment depends on the selected payment method.",
      "Do not send confidential card or banking information through ordinary email or support messages.",
      "Please review our Privacy Policy for information about personal data handling.",
      "Never assume a payment page is genuine solely because it displays a familiar brand or logo."
    ]
  },
  {
    id: "assistance",
    number: "08",
    title: "Payment support and assistance",
    icon: Headphones,
    intro: "If something does not look right, our support team can help you understand the next steps.",
    points: [
      "Keep your order reference and payment transaction reference ready.",
      "Describe whether the payment is successful, failed or pending.",
      "Share only the information required to identify the transaction.",
      "Never send your OTP, PIN, CVV or password to customer support.",
      "Use the official THREADRARE contact page for assistance."
    ]
  }
];

const contents = [
  ["payment-methods", "Payment methods"],
  ["secure-checkout", "Secure checkout"],
  ["payment-processing", "Payment confirmation"],
  ["failed-payments", "Failed payments"],
  ["refunds", "Refunds & reversals"],
  ["customer-safety", "Customer safety"],
  ["privacy", "Privacy & information"],
  ["assistance", "Payment support"],
  ["faqs", "Frequently asked questions"]
];

const faqs = [
  {
    q: "Which payment methods can I use?",
    a: "The payment methods available for your order will be displayed at checkout. Availability may vary depending on your order and payment provider."
  },
  {
    q: "What should I do if money is deducted but my order is not confirmed?",
    a: "Check your bank or payment application for the transaction status. Keep your transaction reference and contact support if the order status remains unclear."
  },
  {
    q: "Is it safe to share my OTP with customer support?",
    a: "No. Never share your OTP, UPI PIN, CVV, ATM PIN or banking password with anyone, including someone claiming to be customer support."
  },
  {
    q: "What happens if my payment fails?",
    a: "Check your payment application or bank statement. If an amount has been debited, keep the transaction reference and contact support for assistance."
  },
  {
    q: "How will I receive an approved refund?",
    a: "Where supported, prepaid refunds are processed through the applicable original payment method. Processing time depends on the payment provider and bank."
  },
  {
    q: "Can I pay through Cash on Delivery?",
    a: "Cash on Delivery may be available for eligible orders. Check the options shown at checkout for your delivery address."
  },
  {
    q: "How can I report a suspicious payment request?",
    a: "Do not approve the request or share confidential information. Contact your bank or payment provider and notify THREADRARE through the official support channel."
  }
];

export default function PaymentSecurity() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="bg-[#fbf9f6] text-[#211f1c]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e1d7] bg-[#f5efe8]">
        <div className="pointer-events-none absolute -right-32 -top-48 h-[550px] w-[550px] rounded-full border border-[#e6d8c8]" />
        <div className="pointer-events-none absolute -right-10 -top-36 h-[390px] w-[390px] rounded-full border border-[#e6d8c8]" />

        <div className="relative mx-auto max-w-[1700px] px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          <div className="mb-12 flex items-center gap-3 text-[11px]">
            <Link to="/" className="text-[#898177] hover:text-[#211f1c]">Home</Link>
            <span className="text-[#b6aa9c]">/</span>
            <span className="font-semibold">Payment & Security</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <ShieldCheck size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">
                  PAYMENT CARE & PROTECTION
                </span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(48px,7.5vw,105px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Shop with
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">confidence.</span>
              </h1>

              <p className="mt-8 max-w-[690px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                A thoughtful shopping experience begins with clarity. Understand payment methods, checkout, transaction updates, refunds and ways to protect your information.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#payment-information" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                  EXPLORE PAYMENT GUIDE <ArrowRight size={16} />
                </a>
                <Link to="/contact" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-[0.08em] transition hover:border-[#a88a63]">
                  GET ASSISTANCE <Headphones size={16} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <LockKeyhole size={17} className="text-[#a88a63}" /> Payment awareness
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <ShieldCheck size={17} className="text-[#a88a63}" /> Customer protection
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE PROMISE</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">Every detail matters.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]">
                  <Sparkles size={26} />
                </span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm">
                    <ShieldCheck size={25} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold">Shop with awareness</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">Know what to check before paying</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#71977e]" />
                </div>
                {[
                  ["01", "Review your order"],
                  ["02", "Choose a payment method"],
                  ["03", "Confirm your transaction"]
                ].map(([n, label]) => (
                  <div key={n} className="flex items-center gap-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4d5c5] bg-white text-[10px] font-semibold text-[#a88a63]">{n}</span>
                    <span className="text-[12px] font-medium text-[#615c55]">{label}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="mt-6 flex items-center gap-4 rounded-[20px] border border-[#ebe3d9] p-4 transition hover:bg-[#faf7f3]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5eee6] text-[#a88a63]">
                  <Headphones size={21} />
                </span>
                <span className="min-w-0 flex-1">
                  <b className="block text-[12px]">Need a little help?</b>
                  <small className="mt-1 block text-[10px] text-[#898177]">Our support page is just a step away.</small>
                </span>
                <ArrowUpRight size={17} className="text-[#a88a63]" />
              </Link>

              <div className="absolute -bottom-5 left-7 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_35px_rgba(30,25,20,0.12)] sm:left-12">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5eee6] text-[#a88a63]">
                  <LockKeyhole size={17} />
                </span>
                <span className="text-[11px] font-semibold text-[#49443e]">Stay informed. Shop thoughtfully.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [CreditCard, "Payment clarity", "Understand the options presented at checkout."],
            [ShieldCheck, "Customer awareness", "Learn how to protect your payment information."],
            [Wallet, "Transaction guidance", "Know what to do if a payment needs attention."]
          ].map(([Icon, title, desc]) => (
            <div key={title} className="flex gap-5 py-8 md:px-7 md:py-10 first:md:pl-0 last:md:pr-0">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f6efe8] text-[#a88a63]">
                <Icon size={24} strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-[14px] font-semibold">{title}</h3>
                <p className="mt-2 max-w-[300px] text-[12px] leading-7 text-[#898177]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section id="payment-information" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 max-w-[700px]">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">PAYMENT INFORMATION</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Everything you need
              <br /><span className="italic text-[#a88a63]">to know.</span>
            </h2>
            <p className="mt-5 text-[12px] leading-7 text-[#817a71]">
              Understand the payment journey, transaction updates and important precautions before completing your purchase.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[245px_minmax(0,1fr)] xl:gap-12">
            <aside className="top-8 rounded-[20px] border border-[#e9e1d7] bg-white p-5 lg:sticky">
              <p className="mb-5 text-[8px] font-bold tracking-[0.22em] text-[#a88a63]">ON THIS PAGE</p>
              <nav className="grid grid-cols-2 gap-x-3 gap-y-1 lg:grid-cols-1">
                {contents.map(([id, label], i) => (
                  <a key={id} href={`#${id}`} className="rounded-lg px-3 py-2.5 text-[10px] text-[#6f6961] transition hover:bg-[#f6f1eb] hover:text-[#a88a63]">
                    <span className="mr-2 text-[8px] text-[#b6a38d]">{String(i + 1).padStart(2, "0")}</span>{label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 rounded-2xl bg-[#f7f2ec] p-4">
                <Headphones size={19} className="text-[#a88a63]" />
                <h3 className="mt-3 text-[11px] font-semibold">Need assistance?</h3>
                <p className="mt-2 text-[10px] leading-5 text-[#817a71]">Talk to our customer support team.</p>
                <Link to="/contact" className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">
                  Contact us <ArrowRight size={12} />
                </Link>
              </div>
            </aside>

            <div className="min-w-0 space-y-5">
              {topics.map(({ id, number, title, icon: Icon, intro, points }) => (
                <article id={id} key={id} className="scroll-mt-8 rounded-[20px] border border-[#e8e1d8] bg-white p-6 transition duration-300 hover:border-[#d5c2ac] sm:p-8 lg:p-9">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#f7f0e9] text-[#a88a63]">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[8px] font-bold tracking-[0.18em] text-[#a88a63]">{number}</span>
                        <span className="h-px w-7 bg-[#ddcdbb]" />
                        <span className="text-[8px] tracking-[0.16em] text-[#aaa095]">THREADRARE GUIDANCE</span>
                      </div>
                      <h3 className="font-serif text-[23px] tracking-[-0.035em] sm:text-[27px]">{title}</h3>
                      <p className="mt-3 text-[11px] leading-7 text-[#817a71] sm:text-[12px]">{intro}</p>
                      <ul className="mt-6 space-y-3">
                        {points.map((point, i) => (
                          <li key={i} className="flex items-start gap-3 text-[11px] leading-6 text-[#68635c]">
                            <CheckCircle2 size={14} className="mt-1 shrink-0 text-[#a88a63]" />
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
                    ["Privacy Policy", "/policies/privacy"],
                    ["Return & Refund Policy", "/policies/refund"],
                    ["Terms & Conditions", "/policies/terms"],
                    ["Cancellation & Returns", "/policies/cancellation-returns"]
                  ].map(([label, path]) => (
                    <Link key={path} to={path} className="flex items-center justify-between border border-[#e4dace] bg-white px-4 py-4 text-[10px] font-semibold transition hover:border-[#a88a63]">
                      {label}<ArrowUpRight size={14} className="text-[#a88a63]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PAYMENT JOURNEY */}
      <section className="border-y border-[#e9e1d7] bg-[#f5efe8] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">YOUR PAYMENT JOURNEY</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">
              A little clarity at <span className="italic text-[#a88a63]">every step.</span>
            </h2>
            <p className="mt-3 text-[11px] text-[#817a71]">A simple guide to completing your purchase with care.</p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [FileText, "01", "Review your order", "Check the items, delivery details and final amount."],
              [CreditCard, "02", "Choose your method", "Select from the payment options available at checkout."],
              [LockKeyhole, "03", "Authorise payment", "Complete the instructions from your payment provider."],
              [CheckCircle2, "04", "Check confirmation", "Review the order and transaction status."]
            ].map(([Icon, n, title, desc]) => (
              <div key={n} className="rounded-[17px] border border-[#e4dace] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7f0e9] text-[#a88a63]">
                    <Icon size={20} />
                  </span>
                  <span className="text-[9px] text-[#b9a58e]">{n}</span>
                </div>
                <h3 className="mt-6 text-[12px] font-semibold">{title}</h3>
                <p className="mt-2 text-[10px] leading-6 text-[#898177]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SAFETY NOTE */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1250px] gap-5 md:grid-cols-2">
          <div className="rounded-[20px] border border-[#ead9c8] bg-[#faf4ed] p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#a88a63]">
              <ShieldCheck size={21} />
            </span>
            <h3 className="mt-5 font-serif text-2xl">Keep your details private</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">
              Never disclose your OTP, UPI PIN, CVV, ATM PIN or banking password. Genuine support should not ask you to reveal these confidential credentials.
            </p>
            <Link to="/policies/privacy" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">
              READ PRIVACY POLICY <ArrowRight size={13} />
            </Link>
          </div>

          <div className="rounded-[20px] border border-[#e8e1d8] bg-white p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f0e9] text-[#a88a63]">
              <Wallet size={21} />
            </span>
            <h3 className="mt-5 font-serif text-2xl">Need help with a payment?</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">
              Keep your order reference and transaction reference ready. Our support page can help you find the right channel for your enquiry.
            </p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">
              CONTACT SUPPORT <ArrowRight size={13} />
            </Link>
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
              <br /><span className="italic text-[#a88a63]">questions.</span>
            </h2>
            <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-[#817a71]">
              Helpful answers about payments, transactions, refunds and customer safety.
            </p>
            <div className="mt-8 rounded-[18px] bg-[#f5f0e9] p-6">
              <Headphones size={22} className="text-[#a88a63]" />
              <h3 className="mt-4 text-[12px] font-semibold">Still have questions?</h3>
              <p className="mt-2 text-[10px] leading-6 text-[#817a71]">Reach out to our customer support team for assistance.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#211f1c] px-5 py-3 text-[9px] font-bold text-white transition hover:bg-[#a88a63]">
                CONTACT SUPPORT <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#e8e1d8]">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="border-b border-[#e8e1d8]">
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between gap-5 py-6 text-left">
                  <span className="text-[12px] font-semibold sm:text-[13px]">{faq.q}</span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${openFaq === i ? "bg-[#211f1c] text-white" : "bg-[#f3efe9] text-[#77716b]"}`}>
                    <ChevronDown size={15} className={`transition-transform ${openFaq === i ? "rotate-180" : ""}`} />
                  </span>
                </button>
                {openFaq === i && (
                  <p className="max-w-[650px] pb-6 pr-10 text-[11px] leading-7 text-[#817a71]">{faq.a}</p>
                )}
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
              Your confidence
              <br />is worth every detail.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">
              Get in touch with THREADRARE if you need help with a payment or transaction.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">
              CONTACT SUPPORT <ArrowRight size={14} />
            </Link>
            <Link to="/policies/refund" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">
              REFUND POLICY <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
