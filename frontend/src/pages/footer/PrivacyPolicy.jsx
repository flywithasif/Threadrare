import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Sparkles, LockKeyhole, UserRound,
  CreditCard, Cookie, Share2, Database, Eye,
  FileText, Headphones, ChevronDown, ArrowRight,
  ArrowUpRight, CheckCircle2, CircleHelp, Fingerprint
} from "lucide-react";

const sections = [
  {
    id: "information",
    number: "01",
    title: "Information we collect",
    icon: UserRound,
    intro: "When you browse or shop with THREADRARE, certain information may be collected to help provide and improve your shopping experience.",
    points: [
      "Contact details such as your name, email address, phone number and delivery address when you provide them.",
      "Order information, including products purchased, order references, delivery details and transaction status.",
      "Account information such as login credentials and profile details, where account features are used.",
      "Messages, support requests and other information you choose to share with us.",
      "Technical information such as browser type, device information, approximate location and website interaction data, where collected."
    ]
  },
  {
    id: "usage",
    number: "02",
    title: "How we use your information",
    icon: Eye,
    intro: "Information is used for purposes connected with providing our services, managing purchases and communicating with customers.",
    points: [
      "To process orders and coordinate delivery.",
      "To manage customer accounts, shopping preferences and saved items where these features are enabled.",
      "To communicate order confirmations, delivery updates and customer support responses.",
      "To handle returns, cancellations, refunds and other purchase-related requests.",
      "To maintain website functionality, prevent misuse and improve the shopping experience.",
      "To send promotional communications where permitted and subject to your available preferences."
    ]
  },
  {
    id: "orders",
    number: "03",
    title: "Orders and payment information",
    icon: CreditCard,
    intro: "Purchases may require order, billing, delivery and payment-related information to complete a transaction.",
    points: [
      "Order details are used to confirm purchases, arrange fulfilment and provide customer support.",
      "Payment transactions may be handled by third-party payment service providers.",
      "Payment providers may process payment information under their own terms and privacy practices.",
      "Payment status and transaction references may be received or retained for order management and reconciliation.",
      "The exact payment information collected and retained depends on the payment methods and providers enabled on the website."
    ]
  },
  {
    id: "cookies",
    number: "04",
    title: "Cookies and similar technologies",
    icon: Cookie,
    intro: "The website may use cookies or similar technologies to support essential functionality and understand how visitors interact with the store.",
    points: [
      "Essential technologies may help maintain shopping sessions and website functionality.",
      "Preference technologies may remember choices made during a visit.",
      "Analytics technologies, if enabled, may help understand website usage and performance.",
      "You can manage cookies through your browser settings. Disabling certain cookies may affect some website features.",
      "Any non-essential tracking or advertising technologies should be used in accordance with applicable consent requirements."
    ]
  },
  {
    id: "sharing",
    number: "05",
    title: "When information may be shared",
    icon: Share2,
    intro: "Information may be shared only where reasonably needed to provide services, complete transactions or meet applicable legal obligations.",
    points: [
      "Delivery and logistics partners may receive the details required to deliver an order.",
      "Payment service providers may process information needed to complete or verify a transaction.",
      "Technology, hosting, analytics and support providers may process information when engaged to support website operations.",
      "Information may be disclosed where required by applicable law or a valid legal request.",
      "Service providers should handle information only for their authorised service purposes and under applicable arrangements."
    ]
  },
  {
    id: "security",
    number: "06",
    title: "How we protect information",
    icon: LockKeyhole,
    intro: "Protecting customer information is important. Appropriate safeguards should be maintained to help prevent unauthorised access, misuse or disclosure.",
    points: [
      "Access to personal information should be limited to authorised purposes.",
      "Appropriate technical and organisational safeguards should be maintained.",
      "Service providers should be selected and managed with attention to information protection.",
      "Customers should keep account passwords and verification codes confidential.",
      "No internet transmission or electronic storage method can be guaranteed to be completely secure."
    ]
  },
  {
    id: "retention",
    number: "07",
    title: "Data retention",
    icon: Database,
    intro: "Information should be retained only for as long as needed for the purpose for which it was collected, subject to applicable legal and operational requirements.",
    points: [
      "Order and transaction records may need to be retained for accounting, tax, dispute resolution and legal purposes.",
      "Account information may be retained while an account remains active and as required for legitimate purposes.",
      "Support communications may be retained to manage and resolve customer requests.",
      "Retention periods may vary depending on the type of information and applicable requirements.",
      "Information should be securely deleted or otherwise handled when it is no longer required, subject to legal retention obligations."
    ]
  },
  {
    id: "choices",
    number: "08",
    title: "Your privacy choices and requests",
    icon: Fingerprint,
    intro: "You can contact us to ask questions about personal information associated with your interactions with THREADRARE.",
    points: [
      "You may request information about personal details you have provided, subject to applicable law and verification.",
      "You may ask for correction of inaccurate or incomplete information.",
      "You may request deletion or withdrawal of consent where applicable, subject to legal and operational requirements.",
      "You may opt out of promotional communications where an unsubscribe option is provided.",
      "We may need to verify your identity before responding to certain requests."
    ]
  },
  {
    id: "children",
    number: "09",
    title: "Children's privacy",
    icon: ShieldCheck,
    intro: "Our website is intended for people who can lawfully make purchases or use online services under applicable law.",
    points: [
      "We do not intentionally seek to collect personal information from children in circumstances where parental consent is required.",
      "Where applicable, appropriate age and parental-consent safeguards should be followed.",
      "If you believe a child has provided personal information inappropriately, contact us so the matter can be reviewed."
    ]
  },
  {
    id: "changes",
    number: "10",
    title: "Updates to this privacy policy",
    icon: FileText,
    intro: "This policy may be updated as website features, business practices or applicable legal requirements change.",
    points: [
      "The latest version will be published on this page.",
      "The updated policy will display its revised effective date once confirmed.",
      "Where required, material changes will be communicated through an appropriate channel.",
      "We encourage customers to review this page periodically."
    ]
  }
];

const contents = [
  ["information", "Information collected"],
  ["usage", "How we use information"],
  ["orders", "Orders & payments"],
  ["cookies", "Cookies"],
  ["sharing", "Information sharing"],
  ["security", "Security"],
  ["retention", "Data retention"],
  ["choices", "Your privacy choices"],
  ["children", "Children's privacy"],
  ["changes", "Policy updates"],
  ["faqs", "Frequently asked questions"]
];

const faqs = [
  {
    q: "What personal information may THREADRARE collect?",
    a: "Depending on how you use the website, this may include contact details, delivery information, account details, order information, support communications and certain technical usage data."
  },
  {
    q: "Is my payment information stored by THREADRARE?",
    a: "Payment transactions may be handled by third-party payment providers. The exact information processed or retained depends on the payment methods and providers enabled on the website."
  },
  {
    q: "Can I request correction of my information?",
    a: "You can contact customer support to request a correction to information you have provided. Verification may be required before changes are made."
  },
  {
    q: "Can I request deletion of my personal information?",
    a: "You may submit a deletion request where applicable. Certain records may need to be retained to meet legal, accounting, transaction or dispute-resolution requirements."
  },
  {
    q: "Does the website use cookies?",
    a: "The website may use essential cookies and, where enabled, preference or analytics technologies. You can manage browser cookies through your device settings."
  },
  {
    q: "How can I contact THREADRARE about privacy?",
    a: "Use the Contact & Support page to submit your question. Include enough information for the team to identify and review your request."
  }
];

export default function PrivacyPolicy() {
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
            <span className="font-semibold">Privacy Policy</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <ShieldCheck size={17} className="text-[#a88a63}"/>
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">YOUR PRIVACY, OUR PRIORITY</span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(48px,7.5vw,105px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Your trust.
                <br/>
                <span className="font-serif font-normal italic text-[#a88a63]">Your privacy.</span>
              </h1>

              <p className="mt-8 max-w-[690px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                Your information deserves thoughtful care. Learn what information may be collected when you use THREADRARE, how it may be used and the choices available to you.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#privacy-information" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                  EXPLORE OUR POLICY <ArrowRight size={16}/>
                </a>
                <Link to="/contact" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-[0.08em] transition hover:border-[#a88a63]">
                  CONTACT US <Headphones size={16}/>
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]"><LockKeyhole size={17} className="text-[#a88a63}"/> Thoughtful data practices</div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]"><ShieldCheck size={17} className="text-[#a88a63}"/> Clear privacy information</div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE PROMISE</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">Your data matters.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]"><Sparkles size={26}/></span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm"><ShieldCheck size={25}/></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold">Privacy with purpose</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">Information deserves responsible handling</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#71977e]"/>
                </div>
                {[
                  ["01","Understand what we collect"],
                  ["02","Know how it may be used"],
                  ["03","Explore your privacy choices"]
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
                  <b className="block text-[12px]">Privacy questions?</b>
                  <small className="mt-1 block text-[10px] text-[#898177]">Reach out to our support team.</small>
                </span>
                <ArrowUpRight size={17} className="text-[#a88a63}"/>
              </Link>

              <div className="absolute -bottom-5 left-7 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_35px_rgba(30,25,20,0.12)] sm:left-12">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5eee6] text-[#a88a63]"><Fingerprint size={17}/></span>
                <span className="text-[11px] font-semibold text-[#49443e]">Trust is personal.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROMISE STRIP */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [Eye,"Clear information","Understand what information may be collected."],
            [LockKeyhole,"Responsible handling","Information should be handled for appropriate purposes."],
            [Fingerprint,"Your choices","Know how to raise privacy-related requests."]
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
      <section id="privacy-information" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 max-w-[700px]">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">PRIVACY INFORMATION</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Transparency in
              <br/><span className="italic text-[#a88a63]">every detail.</span>
            </h2>
            <p className="mt-5 text-[12px] leading-7 text-[#817a71]">
              This page explains the general categories of information that may be handled when using our website. Actual processing depends on the features and services enabled on the store.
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
                        <span className="text-[8px] tracking-[0.16em] text-[#aaa095]">THREADRARE PRIVACY</span>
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
                    ["Terms & Conditions","/policies/terms"],
                    ["Payment & Security","/policies/payment-security"],
                    ["Cancellation & Returns","/policies/cancellation-returns"],
                    ["Contact & Support","/contact"]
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
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">YOUR PRIVACY JOURNEY</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">Your information, <span className="italic text-[#a88a63]">your choices.</span></h2>
            <p className="mt-3 text-[11px] text-[#817a71]">A simple way to understand and raise a privacy-related request.</p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Eye,"01","Understand","Read how information may be collected and used."],
              [FileText,"02","Make a request","Contact us with the details of your privacy query."],
              [ShieldCheck,"03","Verification","We may verify your identity before processing certain requests."],
              [CheckCircle2,"04","Receive a response","The team will review and communicate the next steps."]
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
      <section id="faqs" className="scroll-mt-8 border-t border-[#e9e1d7] bg-white px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">GOOD TO KNOW</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Frequently asked
              <br/><span className="italic text-[#a88a63]">questions.</span>
            </h2>
            <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-[#817a71]">A few helpful answers about information, privacy choices and customer requests.</p>
            <div className="mt-8 rounded-[18px] bg-[#f5f0e9] p-6">
              <CircleHelp size={22} className="text-[#a88a63]"/>
              <h3 className="mt-4 text-[12px] font-semibold">Need more help?</h3>
              <p className="mt-2 text-[10px] leading-6 text-[#817a71]">Reach out to our customer support team.</p>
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
              Your trust deserves
              <br/>thoughtful attention.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">For questions about personal information or this policy, contact our support team.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">CONTACT SUPPORT <ArrowRight size={14}/></Link>
            <Link to="/" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">BACK TO HOME <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
