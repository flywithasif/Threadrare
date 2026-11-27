import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Sparkles, Headphones, MessageSquareText,
  ClipboardList, Clock3, CheckCircle2, ArrowRight,
  ArrowUpRight, ChevronDown, FileText, Scale,
  CircleHelp, Mail, Phone, UserRound, AlertCircle
} from "lucide-react";

const policySections = [
  {
    id: "scope",
    no: "01",
    title: "Purpose of this grievance policy",
    icon: ShieldCheck,
    description: "THREADRARE aims to provide a clear and accessible way for customers to raise concerns relating to purchases, products and customer service.",
    points: [
      "Customers can raise concerns about orders, payments, delivery, products, returns, refunds or website services.",
      "Every grievance should include enough information to help us understand and review the issue.",
      "We aim to handle complaints fairly, respectfully and through an appropriate review process.",
      "This policy should be read alongside our Terms & Conditions, Shipping Policy and Return & Refund Policy."
    ]
  },
  {
    id: "submit",
    no: "02",
    title: "How to submit a grievance",
    icon: ClipboardList,
    description: "Please share your concern through the available customer support channel so it can be recorded and reviewed.",
    points: [
      "Provide your full name and contact details used for the order, where applicable.",
      "Include your order ID or transaction reference if your complaint relates to a purchase.",
      "Describe the concern clearly, including relevant dates and events.",
      "Attach supporting documents, photographs or screenshots where helpful.",
      "Keep any complaint or ticket reference shared with you for future communication."
    ]
  },
  {
    id: "acknowledgement",
    no: "03",
    title: "Complaint acknowledgement",
    icon: MessageSquareText,
    description: "Consumer complaints are acknowledged within the timeline prescribed under applicable e-commerce rules.",
    points: [
      "The grievance officer is required to acknowledge receipt of a consumer complaint within 48 hours.",
      "Where a complaint is submitted through a support channel, retain the available confirmation or ticket reference.",
      "If additional information is needed, the team may contact you using the details provided.",
      "Please ensure your email address and phone number are accurate so that updates can reach you."
    ]
  },
  {
    id: "resolution",
    no: "04",
    title: "Review and resolution",
    icon: Scale,
    description: "Each grievance is reviewed based on the information provided, the nature of the concern and the applicable policy.",
    points: [
      "The grievance officer is required to redress the consumer grievance within one month from its receipt.",
      "Some matters may require additional information or verification before a decision can be communicated.",
      "The outcome and any applicable next steps will be communicated through the available contact channel.",
      "Where a request concerns a return, refund or replacement, the relevant product and payment conditions will also apply."
    ]
  },
  {
    id: "escalation",
    no: "05",
    title: "Follow-up and escalation",
    icon: ArrowUpRight,
    description: "If you have already raised a complaint and need an update, please refer to your complaint or ticket reference.",
    points: [
      "Mention the earlier complaint reference when following up.",
      "Explain what information or resolution is still pending.",
      "Share any new supporting information that may help the review.",
      "If the issue remains unresolved, consumers may seek assistance through the appropriate consumer grievance channels available under applicable law."
    ]
  },
  {
    id: "fairness",
    no: "06",
    title: "Fair and transparent handling",
    icon: CheckCircle2,
    description: "We aim to handle grievances with care and without unfair treatment.",
    points: [
      "Complaints are considered on the information and circumstances relevant to the issue.",
      "Customers should provide accurate information and genuine supporting documents.",
      "Personal information shared for complaint handling should be used for the relevant support and review purpose.",
      "Nothing in this policy is intended to limit rights available to consumers under applicable law."
    ]
  }
];

const faqItems = [
  {
    q: "How can I register a grievance with THREADRARE?",
    a: "Use the customer support or ticket channel and provide your contact details, order reference where applicable, and a clear description of the concern."
  },
  {
    q: "How soon will my complaint be acknowledged?",
    a: "Under the applicable Consumer Protection (E-Commerce) Rules, the grievance officer must acknowledge receipt of a consumer complaint within 48 hours."
  },
  {
    q: "What is the grievance resolution timeline?",
    a: "The applicable e-commerce rules require the grievance officer to redress a consumer grievance within one month from the date of receipt."
  },
  {
    q: "What information should I include?",
    a: "Include your name, reachable contact details, order or transaction reference if relevant, a description of the issue and any supporting documents."
  },
  {
    q: "Can I follow up on an existing complaint?",
    a: "Yes. Refer to your complaint or ticket reference and explain what update or resolution you are waiting for."
  },
  {
    q: "What if my grievance remains unresolved?",
    a: "You may consider approaching the appropriate consumer grievance or dispute-resolution channel available under applicable law."
  }
];

const contents = [
  ["scope", "Purpose & scope"],
  ["submit", "Submit a grievance"],
  ["acknowledgement", "Acknowledgement"],
  ["resolution", "Resolution timeline"],
  ["escalation", "Follow-up & escalation"],
  ["fairness", "Fair handling"],
  ["faqs", "Frequently asked questions"]
];

export default function GrievanceRedressal() {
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
            <span className="font-semibold">Grievance Redressal</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <ShieldCheck size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">
                  CUSTOMER RIGHTS & SUPPORT
                </span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(48px,7.5vw,105px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Your voice
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">matters here.</span>
              </h1>

              <p className="mt-8 max-w-[690px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                Every concern deserves to be heard. Explore how to raise a grievance, what happens after submission and the timelines that guide our complaint-resolution process.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#grievance-information" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                  UNDERSTAND THE PROCESS <ArrowRight size={16} />
                </a>
                <Link to="/create-ticket" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-[0.08em] transition hover:border-[#a88a63]">
                  RAISE A REQUEST <MessageSquareText size={16} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <ShieldCheck size={17} className="text-[#a88a63}" /> Clear complaint process
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <Clock3 size={17} className="text-[#a88a63}" /> Defined response timelines
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE COMMITMENT</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">We are listening.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]">
                  <Sparkles size={26} />
                </span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm">
                    <MessageSquareText size={25} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold">Your concern, our attention</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">A structured grievance process</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#71977e]" />
                </div>

                {[
                  ["01", "Submit your complaint"],
                  ["02", "Receive acknowledgement"],
                  ["03", "Review and resolution"]
                ].map(([n, label]) => (
                  <div key={n} className="flex items-center gap-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4d5c5] bg-white text-[10px] font-semibold text-[#a88a63]">{n}</span>
                    <span className="text-[12px] font-medium text-[#615c55]">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#ebe3d9] p-4">
                  <Clock3 size={19} className="text-[#a88a63]" />
                  <p className="mt-3 font-serif text-2xl">48 hrs</p>
                  <p className="mt-1 text-[9px] text-[#898177]">Acknowledgement</p>
                </div>
                <div className="rounded-2xl border border-[#ebe3d9] p-4">
                  <CheckCircle2 size={19} className="text-[#a88a63]" />
                  <p className="mt-3 font-serif text-2xl">1 month</p>
                  <p className="mt-1 text-[9px] text-[#898177]">Redressal timeline</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THREE PROMISES */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [FileText, "A clear process", "Know how to submit a complaint and what details to include."],
            [Clock3, "Defined timelines", "Understand the applicable acknowledgement and redressal timelines."],
            [Headphones, "Support that listens", "Use the available support channels to raise and follow up on concerns."]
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

      {/* POLICY INFORMATION */}
      <section id="grievance-information" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 max-w-[700px]">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">GRIEVANCE INFORMATION</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              A fair way
              <br /><span className="italic text-[#a88a63]">forward.</span>
            </h2>
            <p className="mt-5 text-[12px] leading-7 text-[#817a71]">
              The following information explains how consumer grievances can be submitted, acknowledged and reviewed.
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
                <Headphones size={19} className="text-[#a88a63}" />
                <h3 className="mt-3 text-[11px] font-semibold">Need assistance?</h3>
                <p className="mt-2 text-[10px] leading-5 text-[#817a71]">Raise a support request with our team.</p>
                <Link to="/create-ticket" className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">Create a ticket <ArrowRight size={12} /></Link>
              </div>
            </aside>

            <div className="min-w-0 space-y-5">
              {policySections.map(({ id, no, title, icon: Icon, description, points }) => (
                <article id={id} key={id} className="scroll-mt-8 rounded-[20px] border border-[#e8e1d8] bg-white p-6 transition duration-300 hover:border-[#d5c2ac] sm:p-8 lg:p-9">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#f7f0e9] text-[#a88a63]">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[8px] font-bold tracking-[0.18em] text-[#a88a63]">{no}</span>
                        <span className="h-px w-7 bg-[#ddcdbb]" />
                        <span className="text-[8px] tracking-[0.16em] text-[#aaa095]">THREADRARE POLICY</span>
                      </div>
                      <h3 className="font-serif text-[23px] tracking-[-0.035em] sm:text-[27px]">{title}</h3>
                      <p className="mt-3 text-[11px] leading-7 text-[#817a71] sm:text-[12px]">{description}</p>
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

              {/* OFFICER DETAILS - MUST BE COMPLETED BEFORE PUBLICATION */}
              <section className="rounded-[20px] border border-[#dfd1c1] bg-[#f7f2ec] p-6 sm:p-8">
                <p className="text-[8px] font-bold tracking-[0.22em] text-[#a88a63]">OFFICIAL GRIEVANCE CONTACT</p>
                <h3 className="mt-3 font-serif text-2xl">Grievance Officer</h3>
                <p className="mt-2 text-[11px] leading-6 text-[#817a71]">
                  The business must publish the appointed grievance officer's actual name, designation and contact details here. Add verified details before making this page public.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {[
                    [UserRound, "Officer name", "Add appointed officer"],
                    [Mail, "Official email", "Add verified email"],
                    [Phone, "Contact number", "Add verified number"]
                  ].map(([Icon, label, value]) => (
                    <div key={label} className="rounded-xl border border-[#e6dbce] bg-white p-4">
                      <Icon size={18} className="text-[#a88a63]" />
                      <p className="mt-3 text-[10px] font-semibold">{label}</p>
                      <p className="mt-1 text-[10px] text-[#92877b]">{value}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="rounded-[18px] border border-[#e8e1d8] bg-white p-6 sm:p-8">
                <p className="text-[8px] font-bold tracking-[0.2em] text-[#a88a63]">RELATED INFORMATION</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Terms & Conditions", "/policies/terms"],
                    ["Return & Refund Policy", "/policies/refund"],
                    ["Cancellation & Returns", "/policies/cancellation-returns"],
                    ["Contact & Support", "/contact"]
                  ].map(([label, path]) => (
                    <Link key={path} to={path} className="flex items-center justify-between border border-[#e8e1d8] px-4 py-4 text-[10px] font-semibold transition hover:border-[#a88a63]">
                      {label}<ArrowUpRight size={14} className="text-[#a88a63]" />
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
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">
              From concern to <span className="italic text-[#a88a63]">clarity.</span>
            </h2>
            <p className="mt-3 text-[11px] text-[#817a71]">A simple overview of the grievance process.</p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [MessageSquareText, "01", "Raise your concern", "Submit your complaint with the relevant details."],
              [ClipboardList, "02", "Acknowledgement", "Receive acknowledgement within the applicable timeline."],
              [FileText, "03", "Review process", "The grievance is reviewed with relevant information."],
              [CheckCircle2, "04", "Resolution update", "Receive an update on the outcome and next steps."]
            ].map(([Icon, n, title, desc]) => (
              <div key={n} className="rounded-[17px] border border-[#e4dace] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f7f0e9] text-[#a88a63]"><Icon size={20} /></span>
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
      <section id="faqs" className="scroll-mt-8 border-t border-[#e9e1d7] bg-white px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">GOOD TO KNOW</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Frequently asked
              <br /><span className="italic text-[#a88a63]">questions.</span>
            </h2>
            <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-[#817a71]">
              Helpful answers about complaints, response timelines and customer support.
            </p>
            <div className="mt-8 rounded-[18px] bg-[#f5f0e9] p-6">
              <CircleHelp size={22} className="text-[#a88a63]" />
              <h3 className="mt-4 text-[12px] font-semibold">Need more help?</h3>
              <p className="mt-2 text-[10px] leading-6 text-[#817a71]">Our support page can help you get started.</p>
              <Link to="/create-ticket" className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#211f1c] px-5 py-3 text-[9px] font-bold text-white transition hover:bg-[#a88a63]">
                RAISE A TICKET <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="border-t border-[#e8e1d8]">
            {faqItems.map((faq, i) => (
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
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#c1a47e]">WE ARE HERE TO LISTEN</p>
            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Your concern deserves
              <br />a thoughtful response.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">
              Start a support request and share how we can help.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/create-ticket" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">
              RAISE A TICKET <ArrowRight size={14} />
            </Link>
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">
              CONTACT SUPPORT <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
