import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail, Headphones, ArrowRight, ArrowUpRight,
  MessageCircle, Clock, ShieldCheck, Sparkles,
  ChevronDown, Send, MapPin, Package, CircleHelp
} from "lucide-react";

const topics = [
  "General enquiry",
  "Order related",
  "Shipping & delivery",
  "Returns & refunds",
  "Product information",
  "Payment assistance",
  "Other"
];

const faqs = [
  ["How can I contact THREADRARE?", "You can write to us at info@threadrare.com using your preferred email application."],
  ["Where can I get help with an order?", "Choose Order related in the enquiry form and include your order reference in your message."],
  ["Where can I find delivery information?", "Visit our Shipping & Delivery page for information about the delivery process."],
  ["How can I ask about a return?", "Please review our Cancellation & Returns and Return & Refund Policy pages."]
];

export default function ContactSupport() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "General enquiry",
    order: "",
    subject: "",
    message: ""
  });
  const [openFaq, setOpenFaq] = useState(0);

  function update(key, value) {
    setForm(current => ({ ...current, [key]: value }));
  }

  function submitForm(event) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `[THREADRARE] ${form.topic}: ${form.subject || "Customer enquiry"}`
    );

    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nEnquiry type: ${form.topic}\nOrder reference: ${form.order || "Not provided"}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:info@threadrare.com?subject=${subject}&body=${body}`;
  }

  const inputClass = "mt-2 h-[50px] w-full border border-[#e7dfd5] bg-white px-4 text-[11px] text-[#211f1c] outline-none transition placeholder:text-[#aaa197] focus:border-[#a88a63]";
  const labelClass = "block text-[9px] font-bold tracking-[0.14em] text-[#706960]";

  return (
    <main className="bg-[#fbf9f6] text-[#211f1c]">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e1d7] bg-[#f5efe8]">
        <div className="pointer-events-none absolute -right-40 -top-48 h-[550px] w-[550px] rounded-full border border-[#e6d8c8]" />
        <div className="pointer-events-none absolute -right-16 -top-40 h-[400px] w-[400px] rounded-full border border-[#e6d8c8]" />

        <div className="relative mx-auto max-w-[1700px] px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          <div className="mb-12 flex items-center gap-3 text-[11px]">
            <Link to="/" className="text-[#898177] hover:text-[#211f1c]">Home</Link>
            <span className="text-[#b6aa9c]">/</span>
            <span className="font-semibold">Contact & Support</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <Headphones size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.22em] text-[#76624a]">
                  HERE WHEN YOU NEED US
                </span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(49px,7.5vw,100px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Let's talk.
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">
                  We're listening.
                </span>
              </h1>

              <p className="mt-8 max-w-[650px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                A question about a product, an order or simply need a little guidance? Reach out to THREADRARE. We'd love to hear from you.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#send-message" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-widest text-white transition hover:bg-[#a88a63]">
                  SEND A MESSAGE <ArrowRight size={15}/>
                </a>
                <a href="mailto:info@threadrare.com" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-widest hover:border-[#a88a63]">
                  EMAIL US <Mail size={15}/>
                </a>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <ShieldCheck size={17} className="text-[#a88a63}"/> Thoughtful assistance
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <MessageCircle size={17} className="text-[#a88a63}"/> We're here to listen
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[600px] rounded-[30px] border border-white bg-white/85 p-7 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE EXPERIENCE</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">Here for you.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]">
                  <Sparkles size={25}/>
                </span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm"><Mail size={24}/></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[13px] font-semibold">Write to our team</h3>
                    <a href="mailto:info@threadrare.com" className="mt-1 block break-all text-[11px] text-[#898177] hover:text-[#a88a63]">info@threadrare.com</a>
                  </div>
                  <ArrowUpRight size={18} className="text-[#a88a63]"/>
                </div>

                {[
                  ["01","Tell us what you need"],
                  ["02","Share the details"],
                  ["03","We'll receive your message"]
                ].map(([n,title]) => (
                  <div key={n} className="flex items-center gap-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4d5c5] bg-white text-[10px] text-[#a88a63]">{n}</span>
                    <span className="text-[11px] font-medium text-[#615c55]">{title}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 rounded-[18px] border border-[#ebe3d9] p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5eee6] text-[#a88a63]"><Headphones size={20}/></span>
                <div>
                  <p className="text-[11px] font-semibold">A little help goes a long way.</p>
                  <p className="mt-1 text-[10px] text-[#898177]">We're just an email away.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT METHODS */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1500px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          <a href="mailto:info@threadrare.com" className="flex gap-5 py-8 transition hover:bg-[#fbf9f6] md:px-7 md:py-10 first:md:pl-0">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f6efe8] text-[#a88a63]"><Mail size={24}/></span>
            <span>
              <b className="block text-[13px]">Email us</b>
              <span className="mt-2 block break-all text-[11px] text-[#898177]">info@threadrare.com</span>
              <span className="mt-3 inline-flex items-center gap-2 text-[9px] font-bold text-[#a88a63]">WRITE AN EMAIL <ArrowUpRight size={12}/></span>
            </span>
          </a>

          <a href="#send-message" className="flex gap-5 py-8 transition hover:bg-[#fbf9f6] md:px-7 md:py-10">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f6efe8] text-[#a88a63]"><MessageCircle size={24}/></span>
            <span>
              <b className="block text-[13px]">Send an enquiry</b>
              <span className="mt-2 block text-[11px] text-[#898177]">Tell us how we can help.</span>
              <span className="mt-3 inline-flex items-center gap-2 text-[9px] font-bold text-[#a88a63]">CONTACT FORM <ArrowRight size={12}/></span>
            </span>
          </a>

          <Link to="/faq" className="flex gap-5 py-8 transition hover:bg-[#fbf9f6] md:px-7 md:py-10 last:md:pr-0">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f6efe8] text-[#a88a63]"><CircleHelp size={24}/></span>
            <span>
              <b className="block text-[13px]">Help & information</b>
              <span className="mt-2 block text-[11px] text-[#898177]">Find answers to common questions.</span>
              <span className="mt-3 inline-flex items-center gap-2 text-[9px] font-bold text-[#a88a63]">EXPLORE FAQs <ArrowUpRight size={12}/></span>
            </span>
          </Link>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section id="send-message" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] items-start gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">GET IN TOUCH</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              We'd love to
              <br/><span className="italic text-[#a88a63]">hear from you.</span>
            </h2>
            <p className="mt-5 max-w-[380px] text-[12px] leading-7 text-[#817a71]">
              Share your question or concern with us. Fill in the details and your email application will open with your message prepared.
            </p>

            <div className="mt-9 border-t border-[#e8e1d8] pt-7">
              <p className="text-[9px] font-bold tracking-widest text-[#a88a63]">DIRECT EMAIL</p>
              <a href="mailto:info@threadrare.com" className="mt-3 inline-block break-all font-serif text-xl transition hover:text-[#a88a63] sm:text-2xl">info@threadrare.com</a>
            </div>

            <div className="mt-8 flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5eee6] text-[#a88a63]"><Clock size={19}/></span>
              <div>
                <b className="text-[11px]">A note about response times</b>
                <p className="mt-2 text-[10px] leading-6 text-[#898177]">We'll respond as soon as we can. A specific support schedule will be published when confirmed.</p>
              </div>
            </div>
          </div>

          <form onSubmit={submitForm} className="rounded-[24px] border border-[#e8e1d8] bg-white p-6 shadow-[0_20px_60px_rgba(50,40,25,0.04)] sm:p-9 lg:p-11">
            <div className="mb-8 flex items-center justify-between gap-4">
              <div>
                <p className="text-[9px] font-bold tracking-[0.2em] text-[#a88a63]">YOUR MESSAGE</p>
                <h3 className="mt-2 font-serif text-2xl">How can we help?</h3>
              </div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5eee6] text-[#a88a63]"><Send size={20}/></span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>YOUR NAME
                <input required value={form.name} onChange={e => update("name",e.target.value)} placeholder="Enter your name" className={inputClass}/>
              </label>
              <label className={labelClass}>EMAIL ADDRESS
                <input required type="email" value={form.email} onChange={e => update("email",e.target.value)} placeholder="you@example.com" className={inputClass}/>
              </label>
              <label className={labelClass}>ENQUIRY TYPE
                <span className="relative block">
                  <select value={form.topic} onChange={e => update("topic",e.target.value)} className={`${inputClass} appearance-none pr-10`}>
                    {topics.map(topic => <option key={topic}>{topic}</option>)}
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-4 top-7 text-[#898177]"/>
                </span>
              </label>
              <label className={labelClass}>ORDER REFERENCE <span className="font-normal text-[#aaa197]">(OPTIONAL)</span>
                <input value={form.order} onChange={e => update("order",e.target.value)} placeholder="Your order ID" className={inputClass}/>
              </label>
              <label className={`${labelClass} sm:col-span-2`}>SUBJECT
                <input required value={form.subject} onChange={e => update("subject",e.target.value)} placeholder="What is your message about?" className={inputClass}/>
              </label>
              <label className={`${labelClass} sm:col-span-2`}>YOUR MESSAGE
                <textarea required minLength={10} rows={6} value={form.message} onChange={e => update("message",e.target.value)} placeholder="Write your message here..." className="mt-2 w-full resize-y border border-[#e7dfd5] bg-white p-4 text-[11px] leading-6 outline-none transition placeholder:text-[#aaa197] focus:border-[#a88a63]"/>
              </label>
            </div>

            <div className="mt-6 flex flex-col gap-4 border-t border-[#eee7df] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[260px] text-[9px] leading-5 text-[#999187]">Your email application will open to send this enquiry to info@threadrare.com.</p>
              <button type="submit" className="inline-flex min-h-[51px] shrink-0 items-center justify-center gap-3 rounded-full bg-[#211f1c] px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-[#a88a63]">
                PREPARE EMAIL <ArrowRight size={15}/>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-t border-[#e9e1d7] bg-[#f5efe8] px-6 py-20 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1350px] gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">A LITTLE GUIDANCE</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight">Good to know.</h2>
            <p className="mt-4 max-w-[330px] text-[11px] leading-7 text-[#817a71]">Some quick answers before you get in touch.</p>
            <Link to="/faq" className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">VISIT ALL FAQs <ArrowUpRight size={14}/></Link>
          </div>

          <div className="border-t border-[#dfd5ca]">
            {faqs.map(([question,answer],i) => (
              <div key={question} className="border-b border-[#dfd5ca]">
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between gap-5 py-5 text-left">
                  <span className="text-[12px] font-semibold">{question}</span>
                  <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${openFaq === i ? "bg-[#211f1c] text-white" : "bg-white text-[#77716b]"}`}>
                    <ChevronDown size={15} className={`transition-transform ${openFaq === i ? "rotate-180" : ""}`}/>
                  </span>
                </button>
                {openFaq === i && <p className="max-w-[650px] pb-5 pr-10 text-[11px] leading-7 text-[#817a71]">{answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT BANNER */}
      <section className="bg-[#211f1c] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#c1a47e]">THE THREADRARE PROMISE</p>
            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight sm:text-4xl">Every concern deserves a thoughtful response.</h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">We're just an email away.</p>
          </div>
          <a href="mailto:info@threadrare.com" className="inline-flex min-h-[51px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">
            EMAIL THREADRARE <ArrowRight size={14}/>
          </a>
        </div>
      </section>
    </main>
  );
}
