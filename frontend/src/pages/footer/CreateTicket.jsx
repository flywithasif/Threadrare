import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, Headphones, ShieldCheck,
  Package, MessageCircle, FileText, ChevronDown,
  Clock, Sparkles, CheckCircle2, Ticket, Mail
} from "lucide-react";

const categories = [
  "Order related",
  "Shipping & delivery",
  "Damaged or defective product",
  "Return & refund",
  "Payment assistance",
  "Product enquiry",
  "Account assistance",
  "Other"
];

const priorities = ["Normal", "High", "Urgent"];

const steps = [
  ["01", "Raise your request", "Tell us what happened and share the relevant details."],
  ["02", "Our team reviews it", "Your request can be reviewed by the appropriate support team."],
  ["03", "Receive guidance", "We'll communicate the next steps through your email."]
];

export default function CreateTicket() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    order: "",
    category: "Order related",
    priority: "Normal",
    subject: "",
    message: ""
  });

  const update = (key, value) => {
    setForm(current => ({ ...current, [key]: value }));
  };

  const inputClass = "mt-2 h-[54px] w-full rounded-[3px] border border-[#e7dfd5] bg-white px-4 text-[12px] text-[#211f1c] outline-none transition placeholder:text-[#aaa197] focus:border-[#a88a63] focus:ring-2 focus:ring-[#a88a63]/10";
  const labelClass = "block text-[9px] font-bold tracking-[0.15em] text-[#706960]";

  function submitTicket(event) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `[THREADRARE SUPPORT] ${form.category} - ${form.subject}`
    );

    const body = encodeURIComponent(
      `SUPPORT REQUEST\n\n` +
      `Customer: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Phone: ${form.phone || "Not provided"}\n` +
      `Order ID: ${form.order || "Not provided"}\n` +
      `Category: ${form.category}\n` +
      `Priority: ${form.priority}\n` +
      `Subject: ${form.subject}\n\n` +
      `Description:\n${form.message}\n\n` +
      `Please review my support request.`
    );

    window.location.href =
      `mailto:info@threadrare.com?subject=${subject}&body=${body}`;
  }

  return (
    <main className="bg-[#fbf9f6] text-[#211f1c]">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e1d7] bg-[#f5efe8]">
        <div className="pointer-events-none absolute -right-40 -top-48 h-[550px] w-[550px] rounded-full border border-[#e6d8c8]" />
        <div className="pointer-events-none absolute -right-16 -top-40 h-[400px] w-[400px] rounded-full border border-[#e6d8c8]" />

        <div className="relative mx-auto max-w-[1700px] px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">

          <div className="mb-14 flex items-center gap-3 text-[11px]">
            <Link to="/" className="text-[#898177] hover:text-[#211f1c]">Home</Link>
            <span className="text-[#b6aa9c]">/</span>
            <span className="font-semibold">Create a Ticket</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <Headphones size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.22em] text-[#76624a]">
                  CUSTOMER CARE & SUPPORT
                </span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(49px,7.5vw,100px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Every concern
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">
                  deserves care.
                </span>
              </h1>

              <p className="mt-8 max-w-[650px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                Something not quite right with your experience? Tell us about it.
                Create a support request and share the details so our team can
                understand how to help.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#ticket-form" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-widest text-white transition hover:bg-[#a88a63]">
                  CREATE A TICKET <ArrowRight size={15} />
                </a>
                <Link to="/contact" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-widest hover:border-[#a88a63]">
                  CONTACT SUPPORT <Headphones size={15} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <ShieldCheck size={17} className="text-[#a88a63}" />
                  Dedicated assistance
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <MessageCircle size={17} className="text-[#a88a63}" />
                  Clear communication
                </div>
              </div>
            </div>

            {/* SUPPORT PROMISE CARD */}
            <div className="relative mx-auto w-full max-w-[600px] rounded-[30px] border border-white bg-white/85 p-7 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">
                    THE THREADRARE PROMISE
                  </p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">
                    Here for you.
                  </h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]">
                  <Sparkles size={25} />
                </span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm">
                    <Ticket size={24} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[13px] font-semibold">Your request matters</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">Support at every step</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#63a47b]" />
                </div>

                {steps.map(([number, title]) => (
                  <div key={number} className="flex items-center gap-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4d5c5] bg-white text-[10px] text-[#a88a63]">
                      {number}
                    </span>
                    <span className="text-[11px] font-medium text-[#615c55]">{title}</span>
                  </div>
                ))}
              </div>

              <Link to="/faq" className="mt-6 flex items-center gap-4 rounded-[18px] border border-[#ebe3d9] p-4 transition hover:border-[#c1a47e]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5eee6] text-[#a88a63]">
                  <Headphones size={20} />
                </span>
                <span className="flex-1">
                  <span className="block text-[11px] font-semibold">Need a little help?</span>
                  <span className="mt-1 block text-[10px] text-[#898177]">Explore frequently asked questions.</span>
                </span>
                <ArrowUpRight size={18} className="text-[#a88a63]" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PROCESS STRIP */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1500px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [FileText, "Share the details", "Describe your concern clearly."],
            [Package, "Include your order", "Add your order reference if applicable."],
            [MessageCircle, "Stay informed", "We can respond through your email."],
          ].map(([Icon, title, description]) => (
            <div key={title} className="flex gap-5 py-8 md:px-7 md:py-10 first:md:pl-0">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f6efe8] text-[#a88a63]">
                <Icon size={24} />
              </span>
              <span>
                <b className="block text-[13px]">{title}</b>
                <span className="mt-2 block text-[11px] leading-6 text-[#898177]">{description}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* TICKET FORM */}
      <section id="ticket-form" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1450px] items-start gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">

          <div className="lg:sticky lg:top-12">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">
              YOUR SUPPORT REQUEST
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Let's get
              <br />
              <span className="italic text-[#a88a63]">things sorted.</span>
            </h2>
            <p className="mt-5 max-w-[380px] text-[12px] leading-7 text-[#817a71]">
              Complete the form with the information below. Giving us clear
              details helps us understand your concern.
            </p>

            <div className="mt-9 border-t border-[#e8e1d8] pt-7">
              <p className="text-[9px] font-bold tracking-widest text-[#a88a63]">DIRECT EMAIL</p>
              <a href="mailto:info@threadrare.com" className="mt-3 inline-block break-all font-serif text-xl transition hover:text-[#a88a63] sm:text-2xl">
                info@threadrare.com
              </a>
            </div>

            <div className="mt-8 flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f5eee6] text-[#a88a63]">
                <Clock size={19} />
              </span>
              <div>
                <b className="text-[11px]">Response information</b>
                <p className="mt-2 text-[10px] leading-6 text-[#898177]">
                  Our support schedule and response time will be confirmed
                  separately. We appreciate your patience.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={submitTicket} className="rounded-[24px] border border-[#e8e1d8] bg-white p-6 shadow-[0_20px_60px_rgba(50,40,25,0.04)] sm:p-9 lg:p-11">

            <div className="mb-9 flex items-center justify-between gap-4 border-b border-[#eee7df] pb-7">
              <div>
                <p className="text-[9px] font-bold tracking-[0.2em] text-[#a88a63]">TICKET DETAILS</p>
                <h3 className="mt-2 font-serif text-2xl">Tell us what happened.</h3>
                <p className="mt-2 text-[10px] text-[#999187]">Fields marked * are required.</p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f5eee6] text-[#a88a63]">
                <Ticket size={21} />
              </span>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              <label className={labelClass}>YOUR NAME *
                <input required value={form.name} onChange={e => update("name", e.target.value)} placeholder="Enter your full name" className={inputClass} />
              </label>

              <label className={labelClass}>EMAIL ADDRESS *
                <input required type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder="you@example.com" className={inputClass} />
              </label>

              <label className={labelClass}>PHONE NUMBER
                <input type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder="Your contact number" className={inputClass} />
              </label>

              <label className={labelClass}>ORDER ID
                <input value={form.order} onChange={e => update("order", e.target.value)} placeholder="e.g. TR-10001" className={inputClass} />
              </label>

              <label className={labelClass}>ISSUE CATEGORY *
                <span className="relative block">
                  <select required value={form.category} onChange={e => update("category", e.target.value)} className={`${inputClass} appearance-none pr-10`}>
                    {categories.map(item => <option key={item}>{item}</option>)}
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-4 top-7 text-[#898177]" />
                </span>
              </label>

              <label className={labelClass}>REQUEST PRIORITY
                <span className="relative block">
                  <select value={form.priority} onChange={e => update("priority", e.target.value)} className={`${inputClass} appearance-none pr-10`}>
                    {priorities.map(item => <option key={item}>{item}</option>)}
                  </select>
                  <ChevronDown size={15} className="pointer-events-none absolute right-4 top-7 text-[#898177]" />
                </span>
              </label>

              <label className={`${labelClass} sm:col-span-2`}>SUBJECT *
                <input required value={form.subject} onChange={e => update("subject", e.target.value)} placeholder="Briefly describe your issue" className={inputClass} />
              </label>

              <label className={`${labelClass} sm:col-span-2`}>DESCRIBE YOUR CONCERN *
                <textarea required minLength={10} rows={7} value={form.message} onChange={e => update("message", e.target.value)} placeholder="Please provide as much detail as possible..." className="mt-2 w-full resize-y rounded-[3px] border border-[#e7dfd5] bg-white p-4 text-[12px] leading-7 outline-none transition placeholder:text-[#aaa197] focus:border-[#a88a63] focus:ring-2 focus:ring-[#a88a63]/10" />
              </label>
            </div>

            <div className="mt-7 border-t border-[#eee7df] pt-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[300px] text-[10px] leading-6 text-[#999187]">
                  Submitting prepares an email to info@threadrare.com.
                  No ticket number is generated until a backend is connected.
                </p>
                <button type="submit" className="inline-flex min-h-[54px] shrink-0 items-center justify-center gap-3 rounded-full bg-[#211f1c] px-8 text-[10px] font-bold tracking-widest text-white transition hover:bg-[#a88a63]">
                  PREPARE SUPPORT REQUEST <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* PROCESS */}
      <section className="border-y border-[#e9e1d7] bg-[#f5efe8] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1350px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">HOW IT WORKS</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">
              A clear path to <span className="italic text-[#a88a63]">resolution.</span>
            </h2>
            <p className="mt-4 text-[11px] text-[#817a71]">
              A simple process to help you get started.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map(([number, title, description]) => (
              <div key={number} className="rounded-[18px] border border-[#e7dace] bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f6efe8] text-[#a88a63]">
                    <CheckCircle2 size={20} />
                  </span>
                  <span className="font-serif text-sm text-[#c1a47e]">{number}</span>
                </div>
                <h3 className="mt-7 text-[13px] font-semibold">{title}</h3>
                <p className="mt-3 text-[11px] leading-7 text-[#817a71]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM BANNER */}
      <section className="bg-[#211f1c] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#c1a47e]">THE THREADRARE PROMISE</p>
            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight sm:text-4xl">
              Every concern deserves a thoughtful response.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">
              Need another way to reach us? Write directly to our team.
            </p>
          </div>
          <a href="mailto:info@threadrare.com" className="inline-flex min-h-[51px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">
            EMAIL THREADRARE <Mail size={14} />
          </a>
        </div>
      </section>
    </main>
  );
}
