import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Truck, Package, Clock3, MapPin, ShieldCheck, Headphones,
  Sparkles, CheckCircle2, ArrowRight, ArrowUpRight,
  ChevronDown, FileText, Wallet, AlertCircle, PackageCheck,
  Navigation, CircleHelp
} from "lucide-react";

const sections = [
  {
    id: "processing",
    number: "01",
    title: "Order processing",
    icon: Package,
    intro: "Every order begins its journey with order confirmation and preparation for dispatch.",
    points: [
      "After placing an order, review the order confirmation and details provided.",
      "Orders are subject to payment confirmation and any necessary order verification.",
      "Processing time may vary depending on product availability, order volume and operational requirements.",
      "Additional verification may be required if any order information needs clarification.",
      "Dispatch information will be shared through the available communication channel when the order is shipped."
    ]
  },
  {
    id: "dispatch",
    number: "02",
    title: "Dispatch and shipment",
    icon: Truck,
    intro: "Once an order is prepared, it moves to the dispatch stage for shipment to the delivery address.",
    points: [
      "Orders are dispatched to the address entered during checkout.",
      "Dispatch timing may vary depending on product availability, location and courier operations.",
      "A shipment or tracking reference may be shared once it becomes available.",
      "Please ensure your delivery address and contact information are accurate before placing the order.",
      "If you need to correct an address, contact support as early as possible. Changes may not be possible after dispatch."
    ]
  },
  {
    id: "delivery",
    number: "03",
    title: "Delivery timelines",
    icon: Clock3,
    intro: "Delivery estimates depend on the destination, courier network and operational conditions.",
    points: [
      "Any estimated delivery date displayed during checkout or in order communication should be used as the applicable estimate.",
      "Delivery timelines can vary between serviceable locations.",
      "Remote destinations may require additional transit time.",
      "Public holidays, weather conditions, transport disruptions and other unforeseen events may affect delivery.",
      "If an order appears delayed beyond its communicated estimate, contact customer support with your order reference."
    ]
  },
  {
    id: "charges",
    number: "04",
    title: "Shipping charges",
    icon: Wallet,
    intro: "Applicable shipping or delivery charges should be visible before you complete your purchase.",
    points: [
      "Review the order summary at checkout for any applicable delivery charges.",
      "The final payable amount should clearly reflect applicable product prices, taxes and delivery charges.",
      "Any free-shipping offer or promotional condition should be reviewed before placing the order.",
      "Shipping charges, where applicable, may vary according to the order and delivery conditions.",
      "Any applicable return-shipping costs are governed by the relevant return and refund conditions."
    ]
  },
  {
    id: "tracking",
    number: "05",
    title: "Track your shipment",
    icon: Navigation,
    intro: "Use the available order and shipment updates to follow your delivery journey.",
    points: [
      "Keep your order reference available when checking delivery progress.",
      "Use the tracking reference or tracking link shared after dispatch, where available.",
      "Courier tracking information may take some time to appear after shipment registration.",
      "Tracking updates are provided according to the information received from the delivery partner.",
      "If tracking information remains unchanged for an extended period, contact customer support."
    ]
  },
  {
    id: "delivery-attempt",
    number: "06",
    title: "Delivery attempts and address details",
    icon: MapPin,
    intro: "Accurate delivery information helps the courier partner complete your delivery successfully.",
    points: [
      "Provide a complete address, including house or building number, locality, city, state and PIN code.",
      "Ensure the registered phone number is reachable around the expected delivery period.",
      "Where required, coordinate with the courier partner for delivery instructions.",
      "If a delivery attempt is unsuccessful, check the courier update and contact support if assistance is needed.",
      "Repeated unsuccessful delivery attempts may result in the shipment being returned according to courier procedures."
    ]
  },
  {
    id: "delays",
    number: "07",
    title: "Delivery delays and exceptions",
    icon: AlertCircle,
    intro: "Some situations outside normal fulfilment operations may affect the expected delivery schedule.",
    points: [
      "Weather conditions, transport disruptions and operational constraints may cause delays.",
      "Courier service availability may differ depending on the destination.",
      "If the delivery estimate changes, refer to the latest available shipment update.",
      "Contact support if your shipment appears delayed or you need help understanding its status.",
      "Any resolution for an order delivered late will be handled in accordance with applicable law and the relevant order conditions."
    ]
  },
  {
    id: "parcel",
    number: "08",
    title: "Damaged or incorrect delivery",
    icon: ShieldCheck,
    intro: "If the delivered parcel or product appears damaged or incorrect, contact the support team for assistance.",
    points: [
      "Check the delivered parcel and product after receipt.",
      "If you notice damage or an incorrect item, document the issue with clear photographs wherever possible.",
      "Keep the original packaging and included items until the concern has been reviewed.",
      "Share your order reference and a description of the issue with customer support.",
      "The available resolution will be communicated after review under the applicable return and refund policy."
    ]
  }
];

const contents = [
  ["processing", "Order processing"],
  ["dispatch", "Dispatch & shipment"],
  ["delivery", "Delivery timelines"],
  ["charges", "Shipping charges"],
  ["tracking", "Shipment tracking"],
  ["delivery-attempt", "Delivery attempts"],
  ["delays", "Delays & exceptions"],
  ["parcel", "Damaged deliveries"],
  ["faqs", "Frequently asked questions"]
];

const faqs = [
  {
    q: "How long will my order take to arrive?",
    a: "Delivery estimates depend on your destination and the courier network. Please refer to the estimated delivery information displayed during checkout or shared in your order communication."
  },
  {
    q: "How can I track my order?",
    a: "Use the tracking link or shipment reference shared after dispatch, wherever available. You can also visit the order tracking page or contact customer support with your order reference."
  },
  {
    q: "Can I change my delivery address?",
    a: "Contact support as early as possible if you need to correct your address. Address changes may not be possible once an order has been dispatched."
  },
  {
    q: "What if my order is delayed?",
    a: "Check the latest tracking update first. If the shipment appears delayed beyond its communicated estimate, contact support with your order reference."
  },
  {
    q: "Are there any shipping charges?",
    a: "Any applicable shipping charges should be displayed in your order summary before you complete checkout. Review the final payable amount before placing your order."
  },
  {
    q: "What should I do if I receive a damaged product?",
    a: "Keep the product and its packaging, take clear photographs of the issue where possible and contact customer support with your order reference."
  },
  {
    q: "What happens if delivery is unsuccessful?",
    a: "Check the courier update for the reason for the unsuccessful attempt. Re-delivery or further handling depends on the courier's process and the shipment status."
  }
];

export default function ShippingDelivery() {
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
            <span className="font-semibold">Shipping & Delivery</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.9fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <Truck size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">DELIVERY & ORDER CARE</span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(48px,7.5vw,105px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                From us,
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">to your door.</span>
              </h1>

              <p className="mt-8 max-w-[690px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                Every order has a journey. Explore how order processing, dispatch, shipment tracking and delivery work at THREADRARE.
              </p>

              <div className="mt-9 flex flex-wrap gap-3">
                <a href="#shipping-information" className="inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                  EXPLORE DELIVERY DETAILS <ArrowRight size={16} />
                </a>
                <Link to="/track-order" className="inline-flex min-h-[54px] items-center gap-3 rounded-full border border-[#d9cbbb] bg-white/70 px-7 text-[10px] font-bold tracking-[0.08em] transition hover:border-[#a88a63]">
                  TRACK YOUR ORDER <Navigation size={16} />
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <PackageCheck size={17} className="text-[#a88a63}" /> Order updates
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <MapPin size={17} className="text-[#a88a63]" /> Delivery information
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9 lg:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE JOURNEY</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">On its way to you.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]">
                  <Sparkles size={26} />
                </span>
              </div>

              <div className="mt-9 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                <div className="flex items-center gap-4 border-b border-[#e6ded4] py-6">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm">
                    <PackageCheck size={25} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[14px] font-semibold">Your order, our care</h3>
                    <p className="mt-1 text-[11px] text-[#898177]">A journey from checkout to delivery</p>
                  </div>
                  <CheckCircle2 size={21} className="text-[#71977e]" />
                </div>

                {[
                  ["01", "Order confirmed"],
                  ["02", "Prepared & dispatched"],
                  ["03", "Out for delivery"]
                ].map(([n, label]) => (
                  <div key={n} className="flex items-center gap-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e4d5c5] bg-white text-[10px] font-semibold text-[#a88a63]">{n}</span>
                    <span className="text-[12px] font-medium text-[#615c55]">{label}</span>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="mt-6 flex items-center gap-4 rounded-[20px] border border-[#ebe3d9] p-4 transition hover:bg-[#faf7f3]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5eee6] text-[#a88a63]"><Headphones size={21} /></span>
                <span className="min-w-0 flex-1">
                  <b className="block text-[12px]">Need a little help?</b>
                  <small className="mt-1 block text-[10px] text-[#898177]">Our support page is just a step away.</small>
                </span>
                <ArrowUpRight size={17} className="text-[#a88a63]" />
              </Link>

              <div className="absolute -bottom-5 left-7 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_35px_rgba(30,25,20,0.12)] sm:left-12">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5eee6] text-[#a88a63]"><Sparkles size={17} /></span>
                <span className="text-[11px] font-semibold text-[#49443e]">Thoughtful from start to finish.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [PackageCheck, "Order preparation", "Orders move through confirmation and dispatch."],
            [Navigation, "Shipment visibility", "Follow available shipment and tracking updates."],
            [Headphones, "Customer assistance", "Get help when you need delivery guidance."]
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
      <section id="shipping-information" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1500px]">
          <div className="mb-12 max-w-[700px]">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">SHIPPING INFORMATION</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.045em] sm:text-5xl">
              Everything you need
              <br /><span className="italic text-[#a88a63]">to know.</span>
            </h2>
            <p className="mt-5 text-[12px] leading-7 text-[#817a71]">
              Understand how orders are prepared, shipped and delivered. Please refer to the delivery estimate and charges shown for your order at checkout.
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
                <Link to="/contact" className="mt-3 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">Contact us <ArrowRight size={12} /></Link>
              </div>
            </aside>

            <div className="min-w-0 space-y-5">
              {sections.map(({ id, number, title, icon: Icon, intro, points }) => (
                <article id={id} key={id} className="scroll-mt-8 rounded-[20px] border border-[#e8e1d8] bg-white p-6 transition duration-300 hover:border-[#d5c2ac] sm:p-8 lg:p-9">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] bg-[#f7f0e9] text-[#a88a63]">
                      <Icon size={22} strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex items-center gap-3">
                        <span className="text-[8px] font-bold tracking-[0.18em] text-[#a88a63]">{number}</span>
                        <span className="h-px w-7 bg-[#ddcdbb]" />
                        <span className="text-[8px] tracking-[0.16em] text-[#aaa095]">THREADRARE POLICY</span>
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
                <p className="text-[8px] font-bold tracking-[0.2em] text-[#a88a63]">RELATED POLICIES</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {[
                    ["Cancellation & Returns", "/policies/cancellation-returns"],
                    ["Return & Refund Policy", "/policies/refund"],
                    ["Terms & Conditions", "/policies/terms"],
                    ["Payment & Security", "/policies/payment-security"]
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

      {/* DELIVERY JOURNEY */}
      <section className="border-y border-[#e9e1d7] bg-[#f5efe8] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-[1250px]">
          <div className="text-center">
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">THE DELIVERY JOURNEY</p>
            <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em] sm:text-4xl">
              From checkout to <span className="italic text-[#a88a63]">your doorstep.</span>
            </h2>
            <p className="mt-3 text-[11px] text-[#817a71]">A simple overview of the order journey.</p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [FileText, "01", "Order confirmed", "Your order details are received and confirmation is shared."],
              [Package, "02", "Order prepared", "The order moves through preparation and packing."],
              [Truck, "03", "Dispatched", "The shipment is handed over for delivery."],
              [MapPin, "04", "Delivered", "The parcel reaches the delivery destination."]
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

      {/* DELIVERY NOTES */}
      <section className="px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto grid max-w-[1250px] gap-5 md:grid-cols-2">
          <div className="rounded-[20px] border border-[#ead9c8] bg-[#faf4ed] p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#a88a63]"><MapPin size={21} /></span>
            <h3 className="mt-5 font-serif text-2xl">Check your address</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">Make sure your address, PIN code and contact details are accurate before completing checkout. This helps avoid preventable delivery issues.</p>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">GET ADDRESS ASSISTANCE <ArrowRight size={13} /></Link>
          </div>
          <div className="rounded-[20px] border border-[#e8e1d8] bg-white p-7 sm:p-9">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f0e9] text-[#a88a63]"><PackageCheck size={21} /></span>
            <h3 className="mt-5 font-serif text-2xl">After delivery</h3>
            <p className="mt-3 text-[11px] leading-7 text-[#817a71]">If your parcel arrives damaged or contains an incorrect product, keep the packaging and contact support with your order details.</p>
            <Link to="/policies/cancellation-returns" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold text-[#98784e]">VIEW RETURN POLICY <ArrowRight size={13} /></Link>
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
            <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-[#817a71]">Find helpful answers about shipping, tracking and delivery.</p>
            <div className="mt-8 rounded-[18px] bg-[#f5f0e9] p-6">
              <CircleHelp size={22} className="text-[#a88a63]" />
              <h3 className="mt-4 text-[12px] font-semibold">Still have questions?</h3>
              <p className="mt-2 text-[10px] leading-6 text-[#817a71]">Reach out to our customer support team for assistance.</p>
              <Link to="/contact" className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#211f1c] px-5 py-3 text-[9px] font-bold text-white transition hover:bg-[#a88a63]">CONTACT SUPPORT <ArrowRight size={13} /></Link>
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
              Your order matters.
              <br />So does every delivery.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">Get in touch with THREADRARE for help with your shipment or delivery.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">CONTACT SUPPORT <ArrowRight size={14} /></Link>
            <Link to="/track-order" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">TRACK YOUR ORDER <ArrowUpRight size={14} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
