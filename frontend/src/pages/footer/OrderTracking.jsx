import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Package, Search, ArrowRight, ArrowUpRight, ShieldCheck,
  Truck, Headphones, Clock3, MapPin, PackageCheck,
  CircleHelp, Mail, Phone, Hash, CheckCircle2, LockKeyhole
} from "lucide-react";

export default function OrderTracking() {
  const [orderId, setOrderId] = useState("");
  const [contact, setContact] = useState("");
  const [contactType, setContactType] = useState("email");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSubmitted(false);

    if (!orderId.trim() || !contact.trim()) {
      setError("Please enter your Order ID and registered contact details.");
      return;
    }

    if (contactType === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (contactType === "phone" &&
      !/^[+]?[\d\s()-]{8,16}$/.test(contact.trim())) {
      setError("Please enter a valid mobile number.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <main className="overflow-hidden bg-[#fbf9f6] text-[#211f1c]">

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e8dfd4] bg-[#f5efe8]">
        <div className="pointer-events-none absolute -right-36 -top-40 h-[560px] w-[560px] rounded-full border border-[#e5d8c9]" />
        <div className="pointer-events-none absolute -right-12 -top-24 h-[380px] w-[380px] rounded-full border border-[#e5d8c9]" />

        <div className="relative mx-auto max-w-[1600px] px-6 pb-16 pt-8 sm:px-10 lg:px-16 lg:pb-24">
          <div className="mb-14 flex items-center gap-3 text-[11px]">
            <Link to="/" className="text-[#898177] hover:text-[#211f1c]">Home</Link>
            <span className="text-[#b6aa9c]">/</span>
            <span className="font-semibold">Track Your Order</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <Package size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a]">
                  YOUR THREADRARE JOURNEY
                </span>
              </div>

              <h1 className="max-w-[800px] text-[clamp(48px,7vw,96px)] font-semibold leading-[0.96] tracking-[-0.075em]">
                Every order has
                <br />
                a <span className="font-serif font-normal italic text-[#a88a63]">journey.</span>
              </h1>

              <p className="mt-8 max-w-[560px] text-[14px] leading-8 text-[#77716b] sm:text-[16px]">
                Waiting for something special? Find your order details and follow your delivery journey, all in one place.
              </p>

              <div className="mt-10 flex flex-wrap gap-7 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <ShieldCheck size={18} className="text-[#a88a63}" />
                  Secure order lookup
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <PackageCheck size={18} className="text-[#a88a63}" />
                  Order information
                </div>
              </div>
            </div>

            {/* TRACKING FORM */}
            <div className="relative mx-auto w-full max-w-[570px] rounded-[28px] border border-white bg-white p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.22em] text-[#a88a63]">ORDER LOOKUP</p>
                  <h2 className="mt-3 font-serif text-3xl tracking-[-0.04em]">Track your order.</h2>
                  <p className="mt-2 text-[11px] leading-6 text-[#898177]">
                    Enter your order reference and registered contact details.
                  </p>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f5eee6] text-[#a88a63]">
                  <Package size={26} strokeWidth={1.5}/>
                </span>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <label className="mb-2 block text-[9px] font-bold tracking-[0.14em] text-[#655d53]">
                    ORDER ID
                  </label>
                  <div className="flex h-[54px] items-center gap-3 rounded-xl border border-[#e7e0d7] px-4 transition focus-within:border-[#a88a63]">
                    <Hash size={17} className="text-[#a88a63]"/>
                    <input
                      value={orderId}
                      onChange={(e) => setOrderId(e.target.value)}
                      placeholder="e.g. TR-2026-0001"
                      className="h-full w-full bg-transparent text-[12px] outline-none placeholder:text-[#b0a99f]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-[9px] font-bold tracking-[0.14em] text-[#655d53]">
                    REGISTERED CONTACT DETAILS
                  </label>

                  <div className="mb-3 flex rounded-xl bg-[#f5f1ec] p-1">
                    <button
                      type="button"
                      onClick={() => {setContactType("email");setContact("");setError("");}}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-[10px] font-semibold transition ${contactType === "email" ? "bg-white text-[#211f1c] shadow-sm" : "text-[#898177]"}`}
                    >
                      <Mail size={14}/> Email address
                    </button>
                    <button
                      type="button"
                      onClick={() => {setContactType("phone");setContact("");setError("");}}
                      className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-3 text-[10px] font-semibold transition ${contactType === "phone" ? "bg-white text-[#211f1c] shadow-sm" : "text-[#898177]"}`}
                    >
                      <Phone size={14}/> Mobile number
                    </button>
                  </div>

                  <div className="flex h-[54px] items-center gap-3 rounded-xl border border-[#e7e0d7] px-4 transition focus-within:border-[#a88a63]">
                    {contactType === "email" ?
                      <Mail size={17} className="text-[#a88a63]"/> :
                      <Phone size={17} className="text-[#a88a63]"/>
                    }
                    <input
                      type={contactType === "email" ? "email" : "tel"}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder={contactType === "email" ? "Enter registered email address" : "Enter registered mobile number"}
                      className="h-full w-full bg-transparent text-[12px] outline-none placeholder:text-[#b0a99f]"
                    />
                  </div>
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[11px] text-red-700">
                    {error}
                  </p>
                )}

                <button type="submit" className="flex min-h-[55px] w-full items-center justify-center gap-3 rounded-full bg-[#211f1c] text-[10px] font-bold tracking-[0.13em] text-white transition hover:bg-[#a88a63]">
                  TRACK MY ORDER <ArrowRight size={16}/>
                </button>
              </form>

              {submitted && (
                <div className="mt-5 rounded-xl border border-[#e6d7c5] bg-[#f8f4ee] p-4">
                  <div className="flex items-center gap-2 text-[11px] font-semibold">
                    <CheckCircle2 size={17} className="text-[#a88a63}"/>
                    Details validated
                  </div>
                  <p className="mt-2 text-[11px] leading-6 text-[#77716b]">
                    Your lookup details are ready. Live order verification will be available once the tracking API is connected.
                  </p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-center gap-2 border-t border-[#eee8e0] pt-5 text-[9px] text-[#999187]">
                <LockKeyhole size={13}/> Your contact details are used for order verification.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRACKING STEPS */}
      <section className="border-b border-[#e9e1d7] bg-white px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-[1350px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.24em] text-[#a88a63]">THE DELIVERY JOURNEY</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">
              From our hands <span className="italic text-[#a88a63]">to yours.</span>
            </h2>
            <p className="mt-3 text-[11px] text-[#898177]">Understand the typical stages of an order.</p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-5">
            {[
              [Package,"01","Order placed","Your purchase request is received."],
              [CheckCircle2,"02","Confirmed","Your order is confirmed."],
              [PackageCheck,"03","Processing","Your order is being prepared."],
              [Truck,"04","On its way","Your shipment is dispatched."],
              [MapPin,"05","Delivered","Your order reaches its destination."]
            ].map(([Icon,n,title,desc],i) => (
              <div key={n} className="relative border-l border-[#e6ddd2] pl-5 sm:border-l-0 sm:pl-0">
                <div className="flex items-center gap-3 sm:flex-col sm:items-start">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f6f0e9] text-[#a88a63]">
                    <Icon size={21} strokeWidth={1.5}/>
                  </span>
                  <span className="text-[9px] font-semibold tracking-widest text-[#b3a38f]">{n}</span>
                </div>
                <h3 className="mt-4 text-[12px] font-semibold">{title}</h3>
                <p className="mt-2 text-[10px] leading-6 text-[#898177]">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT */}
      <section className="bg-[#f5efe8] px-6 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1450px] flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[0.24em] text-[#a88a63]">HERE WHEN YOU NEED US</p>
            <h2 className="mt-4 max-w-[600px] font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              A little help can go
              <br/><span className="italic text-[#a88a63]">a long way.</span>
            </h2>
            <p className="mt-4 max-w-[480px] text-[11px] leading-7 text-[#817a71]">
              Have a question about your purchase? Our support pages can help you find the right next step.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[51px] items-center gap-3 rounded-full bg-[#211f1c] px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-[#a88a63]">
              CONTACT SUPPORT <ArrowRight size={14}/>
            </Link>
            <Link to="/create-ticket" className="inline-flex min-h-[51px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white px-7 text-[9px] font-bold tracking-widest transition hover:border-[#a88a63]">
              RAISE A TICKET <ArrowUpRight size={14}/>
            </Link>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-t border-[#e9e1d7] bg-white px-6 py-7 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1450px] flex-col justify-between gap-4 text-[10px] text-[#898177] sm:flex-row sm:items-center">
          <span className="flex items-center gap-2"><ShieldCheck size={15} className="text-[#a88a63}"/> A considered shopping experience.</span>
          <Link to="/policies/privacy" className="flex items-center gap-2 transition hover:text-[#a88a63]">Your privacy matters <ArrowUpRight size={13}/></Link>
        </div>
      </section>
    </main>
  );
}
