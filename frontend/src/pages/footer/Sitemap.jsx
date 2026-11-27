import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search, ArrowUpRight, ArrowRight, ShoppingBag, Shirt,
  UserRound, Headphones, FileText, Sparkles, Heart,
  Package, BookOpen, Compass, ChevronRight, Globe2
} from "lucide-react";

const groups = [
  {
    id: "shopping",
    number: "01",
    title: "Discover & shop",
    subtitle: "Find something that feels like you.",
    description: "Explore the THREADRARE collections and discover everyday essentials.",
    icon: ShoppingBag,
    featured: true,
    links: [
      ["Shop all", "/shop", "Explore the complete collection"],
      ["All collections", "/collections", "Browse every collection"],
      ["Men's T-shirts", "/collections/men", "Everyday fits and essentials"],
      ["Women's T-shirts", "/collections/women", "Styles made to express"],
      ["Printed T-shirts", "/collections/printed", "Graphics with a point of view"],
      ["New arrivals", "/collections/new-arrivals", "Fresh additions to the edit"],
      ["Trending", "/collections/trending", "What's catching attention"],
      ["Custom printed", "/collections/custom-printed", "Make a design your own"],
      ["Bulk printed", "/collections/bulk-printed", "Explore bulk order options"],
      ["Offer zone", "/offer-zone", "Explore available offers"]
    ]
  },
  {
    id: "account",
    number: "02",
    title: "Your account",
    subtitle: "Everything, in your own space.",
    description: "Manage your personal details, saved pieces and shopping activity.",
    icon: UserRound,
    links: [
      ["Sign in", "/login", "Access your account"],
      ["Create an account", "/register", "Join the THREADRARE community"],
      ["Forgot password", "/forgot-password", "Recover account access"],
      ["My account", "/account", "Your personal dashboard"],
      ["My orders", "/account/orders", "Review your purchases"],
      ["Track an order", "/account/track-order", "Follow your delivery"],
      ["Edit profile", "/account/profile", "Update personal details"],
      ["Saved addresses", "/account/addresses", "Manage delivery addresses"],
      ["Wishlist", "/wishlist", "Return to saved favourites"],
      ["Shopping bag", "/cart", "Review selected products"]
    ]
  },
  {
    id: "support",
    number: "03",
    title: "Customer care",
    subtitle: "A little help goes a long way.",
    description: "Find answers, follow orders and get assistance when you need it.",
    icon: Headphones,
    links: [
      ["Contact & support", "/contact", "Get in touch with our team"],
      ["Frequently asked questions", "/faq", "Find answers to common questions"],
      ["Create a ticket", "/create-ticket", "Submit a support request"],
      ["Order tracking", "/track-order", "Check shipment progress"],
      ["Shipment tracking", "/track-order", "Follow delivery updates"],
      ["Shopping guide", "/shopping-guide", "Helpful shopping information"],
      ["Store locator", "/store-locator", "Find store information"]
    ]
  },
  {
    id: "brand",
    number: "04",
    title: "The THREADRARE story",
    subtitle: "More than what you wear.",
    description: "Get to know the ideas, people and values behind the brand.",
    icon: Sparkles,
    links: [
      ["Our story", "/about", "Discover THREADRARE"],
      ["What is THREADRARE", "/about", "Get to know the brand"],
      ["About us", "/about", "Learn about our approach"],
      ["Who we are", "/about", "The thinking behind the brand"],
      ["Careers", "/careers", "Explore career information"],
      ["Authenticity", "/authenticity", "Our authenticity information"],
      ["Press", "/press", "Brand and press information"],
      ["Customer stories", "/testimonials", "Words from our community"],
      ["Community", "/csr-community", "Community initiatives"],
      ["Sustainability", "/sustainability", "Our sustainability information"],
      ["Responsible disclosure", "/responsible-disclosure", "Security disclosure information"],
      ["The Journal", "/journal", "Ideas, stories and inspiration"]
    ]
  },
  {
    id: "policies",
    number: "05",
    title: "Policies & information",
    subtitle: "The important details, made clear.",
    description: "Review the policies and information that support your shopping experience.",
    icon: FileText,
    links: [
      ["Terms & conditions", "/policies/terms", "Website terms and conditions"],
      ["Cancellation & returns", "/policies/cancellation-returns", "Return and cancellation information"],
      ["Return & refund policy", "/policies/refund", "Refund information and process"],
      ["Order cancellation policy", "/policies/order-cancellation", "Order cancellation details"],
      ["Shipping & delivery", "/policies/shipping", "Delivery information"],
      ["Payment & security", "/policies/payment-security", "Payment and security details"],
      ["Privacy policy", "/policies/privacy", "How privacy is addressed"],
      ["Grievance redressal", "/policies/grievance-redressal", "Grievance support information"],
      ["Developer", "/developer", "Developer information"],
      ["Sitemap", "/sitemap", "You are here"]
    ]
  }
];

export default function Sitemap() {
  const [query, setQuery] = useState("");

  const filteredGroups = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return groups;

    return groups.map(group => ({
      ...group,
      links: group.links.filter(([label, path, description]) =>
        `${label} ${path} ${description} ${group.title}`.toLowerCase().includes(term)
      )
    })).filter(group => group.links.length > 0);
  }, [query]);

  const totalLinks = groups.reduce((total, group) => total + group.links.length, 0);

  return (
    <main className="overflow-hidden bg-[#f8f6f2] text-[#211f1c]">

      {/* INTRO */}
      <section className="relative border-b border-[#e7dfd5] bg-[#f1ece5]">
        <div className="pointer-events-none absolute -right-28 -top-32 h-[490px] w-[490px] rounded-full border border-[#e0d4c5]" />
        <div className="pointer-events-none absolute -right-4 -top-8 h-[330px] w-[330px] rounded-full border border-[#e0d4c5]" />

        <div className="relative mx-auto max-w-[1600px] px-6 pb-16 pt-9 sm:px-10 sm:pb-20 lg:px-16 lg:pb-24">
          <div className="flex items-center gap-3 text-[10px]">
            <Link to="/" className="text-[#898177] hover:text-black">Home</Link>
            <ChevronRight size={12} className="text-[#b6aa9c]" />
            <span className="font-semibold">Sitemap</span>
          </div>

          <div className="mt-16 grid items-end gap-12 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="mb-7 flex items-center gap-3 text-[9px] font-bold tracking-[0.27em] text-[#98784e]">
                <span className="h-px w-9 bg-[#a88a63]" />
                THE THREADRARE DIRECTORY
              </p>

              <h1 className="max-w-[850px] text-[clamp(48px,8vw,105px)] font-semibold leading-[0.91] tracking-[-0.075em]">
                Find your
                <br />
                <span className="font-serif font-normal italic text-[#a88a63]">way around.</span>
              </h1>

              <p className="mt-8 max-w-[570px] text-[13px] leading-8 text-[#77716b] sm:text-[14px]">
                Every collection, every detail, every destination. Explore the complete THREADRARE experience, thoughtfully organised in one place.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-[25px] bg-[#211f1c] p-7 text-white sm:p-9">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold tracking-[0.23em] text-[#c1a47e]">EXPLORE THREADRARE</span>
                  <Compass size={22} className="text-[#c1a47e]" />
                </div>

                <div className="mt-10 flex items-end justify-between">
                  <div>
                    <p className="font-serif text-6xl tracking-[-0.07em]">{String(totalLinks).padStart(2,"0")}</p>
                    <p className="mt-2 text-[9px] tracking-[0.2em] text-white/50">DIRECTORY LINKS</p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-3xl text-[#c1a47e]">05</p>
                    <p className="mt-2 text-[9px] tracking-[0.15em] text-white/50">MAIN CATEGORIES</p>
                  </div>
                </div>

                <div className="mt-8 h-px bg-white/15" />

                <p className="mt-6 text-[11px] leading-7 text-white/60">
                  A considered directory for everything you might want to discover.
                </p>

                <Link to="/shop" className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#c1a47e] px-6 py-3.5 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">
                  EXPLORE THE SHOP <ArrowUpRight size={14}/>
                </Link>
              </div>
              <span className="absolute -bottom-4 -left-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e7ded3] bg-white text-[#a88a63] shadow-lg">
                <Sparkles size={20}/>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORY NAV */}
      <section className="sticky top-0 z-30 border-b border-[#e7dfd5] bg-[#f8f6f2]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1600px] items-center gap-3 overflow-x-auto px-6 py-4 sm:px-10 lg:px-16">
          <span className="hidden shrink-0 text-[8px] font-bold tracking-[0.2em] text-[#a88a63] sm:block">JUMP TO</span>
          {groups.map(group => (
            <a key={group.id} href={`#${group.id}`} className="shrink-0 rounded-full border border-[#e5ddd2] bg-white px-4 py-2.5 text-[9px] font-semibold text-[#6f6961] transition hover:border-[#a88a63] hover:text-[#98784e]">
              {group.number} / {group.title}
            </a>
          ))}
        </div>
      </section>

      {/* SEARCH */}
      <section className="px-6 pb-8 pt-14 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#a88a63]">THE COMPLETE DIRECTORY</p>
            <h2 className="mt-3 font-serif text-3xl tracking-[-0.045em] sm:text-4xl">Where would you like to go?</h2>
          </div>

          <div className="flex h-[52px] w-full max-w-[430px] items-center gap-3 border border-[#e4dace] bg-white px-4 transition focus-within:border-[#a88a63]">
            <Search size={17} className="shrink-0 text-[#a88a63]"/>
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search pages, collections, policies..."
              className="h-full min-w-0 flex-1 bg-transparent text-[11px] outline-none placeholder:text-[#a49b90]"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-[9px] font-bold text-[#98784e]">CLEAR</button>
            )}
          </div>
        </div>
        <p className="mx-auto mt-4 max-w-[1500px] text-[10px] text-[#92897f]">
          {filteredGroups.reduce((total, group) => total + group.links.length, 0)} destinations found
        </p>
      </section>

      {/* DIRECTORY GROUPS */}
      <section className="px-6 pb-24 pt-5 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-[1500px] space-y-6">
          {filteredGroups.length === 0 && (
            <div className="border border-dashed border-[#d8cabb] bg-white px-6 py-20 text-center">
              <Search size={26} className="mx-auto text-[#a88a63]"/>
              <h3 className="mt-4 font-serif text-2xl">Nothing found just yet.</h3>
              <p className="mt-2 text-[11px] text-[#898177]">Try another page name or search term.</p>
              <button onClick={() => setQuery("")} className="mt-5 text-[10px] font-bold tracking-widest text-[#98784e]">CLEAR SEARCH</button>
            </div>
          )}

          {filteredGroups.map(group => {
            const Icon = group.icon;
            return (
              <section id={group.id} key={group.id} className="scroll-mt-28 overflow-hidden border border-[#e7dfd5] bg-white">
                <div className="grid lg:grid-cols-[300px_minmax(0,1fr)]">
                  <div className={`relative flex flex-col justify-between p-7 sm:p-9 ${group.featured ? "bg-[#211f1c] text-white" : "bg-[#f1ece5] text-[#211f1c]"}`}>
                    <div>
                      <div className="flex items-center justify-between">
                        <span className={`text-[9px] font-bold tracking-[0.2em] ${group.featured ? "text-[#c1a47e]" : "text-[#98784e]"}`}>SECTION {group.number}</span>
                        <Icon size={23} className={group.featured ? "text-[#c1a47e]" : "text-[#a88a63]"}/>
                      </div>
                      <h3 className="mt-10 max-w-[250px] font-serif text-3xl leading-tight tracking-[-0.045em] sm:text-4xl">{group.title}</h3>
                      <p className={`mt-4 text-[11px] font-semibold ${group.featured ? "text-[#c1a47e]" : "text-[#98784e]"}`}>{group.subtitle}</p>
                      <p className={`mt-4 max-w-[245px] text-[11px] leading-7 ${group.featured ? "text-white/55" : "text-[#817a71]"}`}>{group.description}</p>
                    </div>
                    <div className={`mt-12 flex items-center justify-between border-t pt-5 ${group.featured ? "border-white/15" : "border-[#ded4c8]"}`}>
                      <span className={`text-[9px] tracking-[0.15em] ${group.featured ? "text-white/50" : "text-[#91877b]"}`}>EXPLORE SECTION</span>
                      <span className={`font-serif text-3xl ${group.featured ? "text-[#c1a47e]" : "text-[#a88a63]"}`}>{String(group.links.length).padStart(2,"0")}</span>
                    </div>
                  </div>

                  <div className="grid content-start sm:grid-cols-2">
                    {group.links.map(([label,path,description],index) => (
                      <Link key={`${path}-${label}`} to={path} className="group flex min-h-[94px] items-center gap-4 border-b border-[#eee9e2] px-5 py-5 transition hover:bg-[#faf7f3] sm:px-7">
                        <span className="text-[9px] text-[#b4a38f]">{String(index+1).padStart(2,"0")}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[12px] font-semibold text-[#34302b] transition group-hover:text-[#98784e]">{label}</span>
                          <span className="mt-1 block text-[9px] leading-5 text-[#989087]">{description}</span>
                        </span>
                        <ArrowUpRight size={15} className="shrink-0 text-[#b7a48d] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#98784e]"/>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="bg-[#211f1c] px-6 py-16 text-white sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex max-w-[1500px] flex-col justify-between gap-9 lg:flex-row lg:items-center">
          <div>
            <p className="text-[9px] font-bold tracking-[0.25em] text-[#c1a47e]">THE THREADRARE EXPERIENCE</p>
            <h2 className="mt-4 max-w-[650px] font-serif text-3xl leading-tight tracking-[-0.04em] sm:text-4xl">
              Still exploring?
              <br/><span className="italic text-[#c1a47e]">There's more to discover.</span>
            </h2>
            <p className="mt-4 text-[11px] leading-6 text-white/55">Find your next favourite piece in the THREADRARE collection.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/shop" className="inline-flex min-h-[50px] items-center gap-3 rounded-full bg-[#c1a47e] px-7 text-[9px] font-bold tracking-widest text-[#211f1c] transition hover:bg-white">EXPLORE THE SHOP <ArrowRight size={14}/></Link>
            <Link to="/contact" className="inline-flex min-h-[50px] items-center gap-3 rounded-full border border-white/25 px-7 text-[9px] font-bold tracking-widest text-white transition hover:bg-white/10">CONTACT US <ArrowUpRight size={14}/></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
