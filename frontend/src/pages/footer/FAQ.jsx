import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search, ChevronDown, ArrowRight, ArrowUpRight,
  Package, CreditCard, Truck, RefreshCw, UserRound,
  ShoppingBag, ShieldCheck, Headphones, MessageCircle,
  CircleHelp, X
} from "lucide-react";

const categories = [
  { name: "All questions", icon: CircleHelp },
  { name: "Orders", icon: Package },
  { name: "Payments", icon: CreditCard },
  { name: "Shipping", icon: Truck },
  { name: "Returns", icon: RefreshCw },
  { name: "Account", icon: UserRound },
];

const questions = [
  {
    category: "Orders",
    question: "How do I place an order on THREADRARE?",
    answer: "Browse the collection, select the product and available options, add it to your shopping bag and follow the checkout instructions. Review your order details carefully before confirming your purchase."
  },
  {
    category: "Orders",
    question: "How can I check my order status?",
    answer: "Use the order information and tracking options made available through your account or order confirmation. Tracking details can be viewed once they are available for your shipment."
  },
  {
    category: "Orders",
    question: "Can I change my order after placing it?",
    answer: "Changes may depend on the order's fulfilment stage. Contact customer support as soon as possible with your order reference and the change you are requesting."
  },
  {
    category: "Orders",
    question: "Where can I find my order details?",
    answer: "When account and order services are available, your order details can be accessed through the My Orders section. Keep your order confirmation for reference."
  },
  {
    category: "Payments",
    question: "Which payment methods can I use?",
    answer: "Available payment methods are displayed during checkout. Please review the options shown at the time of placing your order."
  },
  {
    category: "Payments",
    question: "What should I do if my payment fails?",
    answer: "Check whether the amount was deducted from your account and review the payment status. If the payment remains unclear, contact customer support with your order reference and relevant transaction details. Do not share your PIN, password or OTP."
  },
  {
    category: "Payments",
    question: "How can I know whether my payment was successful?",
    answer: "Refer to the payment status displayed during checkout and any order confirmation communication. If the status is unclear, contact support before attempting another payment."
  },
  {
    category: "Shipping",
    question: "How long will my order take to arrive?",
    answer: "Delivery estimates can vary by product, destination and fulfilment conditions. Please refer to the delivery estimate shown for your order and the Shipping & Delivery Policy."
  },
  {
    category: "Shipping",
    question: "How can I track my shipment?",
    answer: "Use the tracking details shared for your order when available. You can also visit the Track Order page for the available tracking options."
  },
  {
    category: "Shipping",
    question: "Can I change my delivery address?",
    answer: "Address changes may depend on the stage of order processing. Contact support promptly with your order reference and the corrected address. A change may not be possible after dispatch."
  },
  {
    category: "Returns",
    question: "What is the return policy?",
    answer: "Return eligibility depends on the product category and the conditions displayed on the product page or order information. Please review the Return & Refund Policy before submitting a request."
  },
  {
    category: "Returns",
    question: "What if I receive a damaged or incorrect product?",
    answer: "Contact customer support with your order reference, a description of the issue and clear photographs where possible. Keep the product and its packaging until you receive further instructions."
  },
  {
    category: "Returns",
    question: "How will I receive an approved refund?",
    answer: "Approved refunds are handled according to the applicable refund conditions and payment-provider procedures. The available method and processing time may depend on the original payment method."
  },
  {
    category: "Account",
    question: "How do I create a THREADRARE account?",
    answer: "Visit the account registration page and follow the instructions shown there. Use accurate contact details so that account-related communication can reach you."
  },
  {
    category: "Account",
    question: "What if I forget my password?",
    answer: "Use the Forgot Password option on the login page and follow the account recovery instructions displayed there."
  },
  {
    category: "Account",
    question: "How can I update my profile details?",
    answer: "When account profile services are available, you can manage your personal details through the account area. Contact support if you need assistance."
  }
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All questions");
  const [search, setSearch] = useState("");
  const [openQuestion, setOpenQuestion] = useState(0);

  const filteredQuestions = useMemo(() => {
    const term = search.trim().toLowerCase();

    return questions.filter((item) => {
      const matchesCategory =
        activeCategory === "All questions" || item.category === activeCategory;

      const matchesSearch =
        !term ||
        item.question.toLowerCase().includes(term) ||
        item.answer.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function changeCategory(category) {
    setActiveCategory(category);
    setOpenQuestion(0);
  }

  return (
    <main className="bg-[#fbf9f6] text-[#211f1c]">

      {/* EDITORIAL HERO */}
      <section className="relative overflow-hidden border-b border-[#e9e1d7] bg-[#f5efe8]">
        <div className="pointer-events-none absolute -right-36 -top-48 h-[580px] w-[580px] rounded-full border border-[#e6d8c8]" />
        <div className="pointer-events-none absolute -right-10 -top-36 h-[400px] w-[400px] rounded-full border border-[#e6d8c8]" />

        <div className="relative mx-auto max-w-[1700px] px-6 pb-16 pt-8 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          <div className="mb-12 flex items-center gap-3 text-[11px]">
            <Link to="/" className="text-[#898177] transition hover:text-[#211f1c]">Home</Link>
            <span className="text-[#b6aa9c]">/</span>
            <span className="font-semibold">Frequently Asked Questions</span>
          </div>

          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
            <div>
              <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-[#dfd1c1] bg-white/70 px-5 py-3">
                <CircleHelp size={17} className="text-[#a88a63]" />
                <span className="text-[9px] font-bold tracking-[0.23em] text-[#76624a] sm:text-[10px]">
                  HERE TO MAKE THINGS SIMPLE
                </span>
              </div>

              <h1 className="max-w-[850px] text-[clamp(50px,7.5vw,104px)] font-semibold leading-[0.94] tracking-[-0.075em]">
                Questions?
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">We've got you.</span>
              </h1>

              <p className="mt-8 max-w-[650px] text-[14px] leading-8 text-[#77716b] sm:text-[16px] sm:leading-9">
                Everything you need to know about shopping with THREADRARE. Find helpful information about orders, payments, deliveries, returns and your account.
              </p>

              <a href="#faq-content" className="mt-9 inline-flex min-h-[54px] items-center gap-4 rounded-full bg-[#211f1c] px-7 text-[10px] font-bold tracking-[0.08em] text-white transition hover:bg-[#a88a63]">
                FIND YOUR ANSWER <ArrowRight size={16}/>
              </a>

              <div className="mt-12 flex flex-wrap gap-x-9 gap-y-4 border-t border-[#dfd5ca] pt-7">
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <MessageCircle size={17} className="text-[#a88a63}"/> Helpful answers
                </div>
                <div className="flex items-center gap-3 text-[11px] text-[#77716b]">
                  <Headphones size={17} className="text-[#a88a63}"/> Customer assistance
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[590px] rounded-[30px] border border-white bg-white/85 p-6 shadow-[0_30px_90px_rgba(65,48,30,0.09)] sm:p-9">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[9px] font-bold tracking-[0.24em] text-[#a49a8e]">THE THREADRARE HELP DESK</p>
                  <h2 className="mt-4 font-serif text-3xl tracking-[-0.04em]">A little clarity goes a long way.</h2>
                </div>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[19px] bg-[#f5eee6] text-[#a88a63]">
                  <SparklesIcon />
                </span>
              </div>

              <div className="mt-8 rounded-[22px] bg-[#f8f5f1] px-5 sm:px-7">
                {[
                  [Package, "Orders & purchases", "From checkout to confirmation"],
                  [Truck, "Shipping & delivery", "Know what happens next"],
                  [RefreshCw, "Returns & refunds", "Understand your options"]
                ].map(([Icon,title,desc],i) => (
                  <div key={title} className={`flex items-center gap-4 py-5 ${i !== 2 ? "border-b border-[#e6ded4]" : ""}`}>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#a88a63] shadow-sm"><Icon size={21}/></span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-[12px] font-semibold">{title}</h3>
                      <p className="mt-1 text-[10px] text-[#898177]">{desc}</p>
                    </div>
                    <ArrowUpRight size={16} className="text-[#b2a18e]"/>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="mt-6 flex items-center gap-4 rounded-[20px] border border-[#ebe3d9] p-4 transition hover:bg-[#faf7f3]">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f5eee6] text-[#a88a63]"><Headphones size={21}/></span>
                <span className="min-w-0 flex-1">
                  <b className="block text-[12px]">Prefer to talk to someone?</b>
                  <small className="mt-1 block text-[10px] text-[#898177]">Visit our contact and support page.</small>
                </span>
                <ArrowUpRight size={17} className="text-[#a88a63]"/>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK BENEFITS */}
      <section className="border-b border-[#eae3da] bg-white">
        <div className="mx-auto grid max-w-[1700px] divide-y divide-[#eae3da] px-6 sm:px-10 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-16">
          {[
            [Search,"Easy to explore","Find the information you need without the guesswork."],
            [ShieldCheck,"Clear information","Understand the policies that apply to your purchase."],
            [Headphones,"Help when needed","Know where to reach us when you need assistance."]
          ].map(([Icon,title,desc]) => (
            <div key={title} className="flex gap-5 py-8 md:px-7 md:py-10 first:md:pl-0 last:md:pr-0">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[#f6efe8] text-[#a88a63]"><Icon size={23} strokeWidth={1.6}/></span>
              <div>
                <h3 className="text-[14px] font-semibold">{title}</h3>
                <p className="mt-2 max-w-[290px] text-[12px] leading-7 text-[#898177]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ SEARCH AND ACCORDION */}
      <section id="faq-content" className="scroll-mt-8 px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
            <div>
              <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">THE HELP CENTRE</p>
              <h2 className="mt-4 font-serif text-4xl tracking-[-0.045em] sm:text-5xl">
                Find what you're
                <br/><span className="italic text-[#a88a63]">looking for.</span>
              </h2>
              <p className="mt-4 max-w-[510px] text-[12px] leading-7 text-[#817a71]">
                Browse by topic or search for a specific question. Select any question to read its answer.
              </p>
            </div>

            <div className="w-full lg:max-w-[420px]">
              <label className="mb-2 block text-[9px] font-bold tracking-[0.16em] text-[#817a71]">SEARCH HELP ARTICLES</label>
              <div className="flex h-[54px] items-center border border-[#e4dace] bg-white px-4 transition focus-within:border-[#a88a63]">
                <Search size={18} className="shrink-0 text-[#a88a63]"/>
                <input
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setOpenQuestion(0); }}
                  placeholder="Search orders, delivery, returns..."
                  className="h-full min-w-0 flex-1 bg-transparent px-3 text-[11px] outline-none placeholder:text-[#aaa197]"
                />
                {search && <button onClick={() => setSearch("")} aria-label="Clear search" className="text-[#8b8176]"><X size={16}/></button>}
              </div>
            </div>
          </div>

          <div className="mb-9 flex flex-wrap gap-2">
            {categories.map(({name,icon:Icon}) => (
              <button
                key={name}
                onClick={() => changeCategory(name)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-3 text-[9px] font-semibold transition sm:px-5 ${
                  activeCategory === name
                    ? "border-[#211f1c] bg-[#211f1c] text-white"
                    : "border-[#e5ddd2] bg-white text-[#77716b] hover:border-[#a88a63] hover:text-[#98784e]"
                }`}
              >
                <Icon size={14}/>{name}
              </button>
            ))}
          </div>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_300px] xl:gap-16">
            <div>
              <div className="mb-5 flex items-center justify-between">
                <p className="text-[9px] font-bold tracking-[0.17em] text-[#a88a63]">
                  {activeCategory.toUpperCase()} / QUESTIONS
                </p>
                <p className="text-[10px] text-[#91877c]">{filteredQuestions.length} articles</p>
              </div>

              <div className="border-t border-[#e8e1d8]">
                {filteredQuestions.length > 0 ? filteredQuestions.map((item,index) => (
                  <article key={item.question} className="border-b border-[#e8e1d8]">
                    <button
                      onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}
                      aria-expanded={openQuestion === index}
                      className="flex w-full items-center justify-between gap-5 py-6 text-left sm:py-7"
                    >
                      <span className="flex min-w-0 items-start gap-4">
                        <span className="mt-0.5 hidden text-[9px] font-semibold text-[#b6a38d] sm:block">{String(index+1).padStart(2,"0")}</span>
                        <span>
                          <span className="block text-[12px] font-semibold leading-6 sm:text-[13px]">{item.question}</span>
                          <span className="mt-1 block text-[8px] font-semibold tracking-[0.15em] text-[#a88a63]">{item.category.toUpperCase()}</span>
                        </span>
                      </span>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${openQuestion === index ? "bg-[#211f1c] text-white" : "bg-[#f1ede7] text-[#77716b]"}`}>
                        <ChevronDown size={15} className={`transition-transform ${openQuestion === index ? "rotate-180" : ""}`}/>
                      </span>
                    </button>
                    {openQuestion === index && (
                      <div className="max-w-[720px] pb-7 pl-0 sm:pl-8">
                        <p className="text-[11px] leading-7 text-[#817a71] sm:text-[12px]">{item.answer}</p>
                      </div>
                    )}
                  </article>
                )) : (
                  <div className="flex min-h-[250px] flex-col items-center justify-center border-b border-[#e8e1d8] px-6 text-center">
                    <Search size={27} className="text-[#a88a63]"/>
                    <h3 className="mt-4 font-serif text-2xl">No matches found.</h3>
                    <p className="mt-2 text-[11px] text-[#898177]">Try a different search term or choose another category.</p>
                    <button onClick={() => { setSearch(""); setActiveCategory("All questions"); }} className="mt-5 text-[9px] font-bold tracking-widest text-[#98784e]">CLEAR FILTERS</button>
                  </div>
                )}
              </div>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-8">
              <div className="rounded-[20px] border border-[#e8e1d8] bg-white p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f6efe8] text-[#a88a63]"><Headphones size={22}/></span>
                <p className="mt-6 text-[9px] font-bold tracking-[0.2em] text-[#a88a63]">PERSONAL ASSISTANCE</p>
                <h3 className="mt-3 font-serif text-2xl">Still need a hand?</h3>
                <p className="mt-3 text-[11px] leading-7 text-[#817a71]">If you cannot find the answer you're looking for, visit our support page and share your question.</p>
                <Link to="/contact" className="mt-6 flex min-h-[48px] items-center justify-center gap-3 bg-[#211f1c] px-5 text-[9px] font-bold tracking-widest text-white transition hover:bg-[#a88a63]">CONTACT SUPPORT <ArrowRight size={14}/></Link>
              </div>

              <div className="rounded-[20px] bg-[#f5efe8] p-6">
                <p className="text-[9px] font-bold tracking-[0.2em] text-[#a88a63]">USEFUL INFORMATION</p>
                <div className="mt-4 space-y-1">
                  {[
                    ["Terms & Conditions","/policies/terms"],
                    ["Shipping & Delivery","/policies/shipping"],
                    ["Returns & Refunds","/policies/refund"],
                    ["Privacy Policy","/policies/privacy"]
                  ].map(([label,path]) => (
                    <Link key={path} to={path} className="flex items-center justify-between border-b border-[#e4dace] py-4 text-[10px] font-medium transition hover:text-[#98784e] last:border-0">
                      {label}<ArrowUpRight size={14} className="text-[#a88a63]"/>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* BOTTOM SUPPORT BANNER */}
      <section className="bg-[#211f1c] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1500px] flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#c1a47e]">WE ARE HERE FOR YOU</p>
            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Every question deserves
              <br/>a thoughtful answer.
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">Reach out through our customer support page whenever you need assistance.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">GET IN TOUCH <ArrowRight size={14}/></Link>
            <Link to="/policies/terms" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">READ OUR TERMS <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function SparklesIcon() {
  return <span className="text-[25px]">✧</span>;
}
