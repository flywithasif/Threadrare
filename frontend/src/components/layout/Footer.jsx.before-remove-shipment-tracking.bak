import { Link } from "react-router-dom";

const columns = [
  {
    title: "QUICK LINKS",
    links: [
      ["Shop All", "/shop"],
      ["Collections", "/collections"],
      ["New Arrivals", "/collections/new-arrivals"],
      ["Trending", "/collections/trending"],
      ["Wishlist", "/wishlist"],
      ["Our Story", "/about"],
      ["My Account", "/register"],
      ["The Journal", "/journal"],
    ],
  },
  {
    title: "BRAND",
    links: [
      ["What Is THREADRARE", "/about"],
      ["About Us", "/about"],
      ["Who We Are", "/about"],
      ["Careers", "/careers"],
      ["Authenticity", "/authenticity"],
      ["Press", "/press"],
      ["Customer Stories", "/testimonials"],
      ["Community", "/csr-community"],
      ["Sustainability", "/sustainability"],
      ["Responsible Disclosure", "/responsible-disclosure"],
    ],
  },
  {
    title: "CUSTOMER CARE",
    links: [
      ["Contact & Support", "/contact"],
      ["Create a Ticket", "/create-ticket"],
      ["FAQs", "/faq"],
      ["Order Tracking", "/track-order"],
      ["Shipment Tracking", "/track-order"],
      ["Store Locator", "/store-locator"],
      ["Shopping Guide", "/shopping-guide"],
    ],
  },
  {
    title: "POLICIES & INFORMATION",
    links: [
      ["Cancellation & Returns", "/policies/cancellation-returns"],
      ["Terms & Conditions", "/policies/terms"],
      ["Shipping & Delivery", "/policies/shipping"],
      ["Return & Refund Policy", "/policies/refund"],
      ["Payment & Security", "/policies/payment-security"],
      ["Privacy Policy", "/policies/privacy"],
      ["Order Cancellation Policy", "/policies/order-cancellation"],
      ["Grievance Redressal", "/policies/grievance-redressal"],
      ["Offer Zone", "/offer-zone"],
      ["Sitemap", "/sitemap"],
      ["Developer", "/developer"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#000000] text-white">
      <div className="mx-auto grid max-w-[1700px] grid-cols-1 gap-12 px-6 py-16 sm:px-10 md:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr_1.15fr] lg:gap-10 lg:px-16 lg:py-20">
        <div className="max-w-[400px]">
          <Link to="/" className="inline-block">
            <span className="font-serif text-[35px] font-semibold tracking-[-0.09em]">
              THREADRARE<span className="text-[#b69a75]">.</span>
            </span>
          </Link>

          <p className="mt-4 text-[9px] font-semibold tracking-[0.3em] text-[#b69a75]">
            MADE FOR YOUR OWN WAY
          </p>

          <p className="mt-7 text-[13px] leading-[2] text-[#b8b0bd]">
            A considered approach to everyday dressing. Discover thoughtfully
            designed T-shirts, distinctive details and effortless styles
            made to feel like your own.
          </p>

          <p className="mt-8 text-[10px] font-bold tracking-[0.18em] text-[#c1a47e]">
            THE THREADRARE EDIT
          </p>
          <p className="mt-3 max-w-[300px] text-[11px] leading-6 text-[#a9a1ae]">
            Style is personal. Make it yours.
          </p>
        </div>

        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="mb-7 text-[10px] font-bold tracking-[0.18em] text-[#c1a47e]">
              {column.title}
            </h3>

            <div className="flex flex-col items-start gap-3">
              {column.links.map(([label, path]) => (
                <Link
                  key={`${column.title}-${label}`}
                  to={path}
                  className="text-[11px] leading-5 text-[#b8b0bd] transition-colors duration-200 hover:text-[#c1a47e]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-y border-white/10">
        <div className="mx-auto grid max-w-[1700px] grid-cols-1 gap-7 px-6 py-8 sm:grid-cols-3 sm:px-10 lg:px-16">
          {[
            ["✳", "CONSIDERED DESIGN", "Details that make a difference"],
            ["◇", "EVERYDAY EXPRESSION", "Style that feels like your own"],
            ["✧", "THE THREADRARE EDIT", "A distinct point of view"],
          ].map(([symbol, title, subtitle]) => (
            <div key={title} className="flex items-center gap-4">
              <span className="font-serif text-[27px] text-[#b69a75]">{symbol}</span>
              <div>
                <p className="text-[10px] font-bold tracking-[0.13em]">{title}</p>
                <p className="mt-1 text-[10px] text-[#99919f]">{subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto flex max-w-[1700px] flex-col gap-3 px-6 py-6 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-16">
        <p className="text-[10px] text-[#918997]">
          © {new Date().getFullYear()} THREADRARE. All rights reserved.
        </p>

        <span className="font-serif text-[18px] italic text-[#b69a75]">
          Made for your own way.
        </span>

        <Link
          to="/policies/privacy"
          className="text-[10px] text-[#918997] transition hover:text-[#c1a47e]"
        >
          Your Privacy Matters
        </Link>
      </div>
    </footer>
  );
}

