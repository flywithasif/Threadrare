import { Link } from "react-router-dom";
import { Package, Truck, CheckCircle2, XCircle, ArrowUpRight, Heart, ShoppingBag, MapPin, Ticket, UserRound } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

const stats = [
  ["TOTAL ORDERS", "0", Package],
  ["IN PROGRESS", "0", Truck],
  ["DELIVERED", "0", CheckCircle2],
  ["CANCELLED", "0", XCircle],
];

const actions = [
  ["/account/orders", "Order history", "Review your purchases and order details.", Package],
  ["/account/track-order", "Track an order", "Follow the progress of your delivery.", Truck],
  ["/account/profile", "Edit profile", "Keep your personal details up to date.", UserRound],
  ["/account/addresses", "Saved addresses", "Manage your delivery destinations.", MapPin],
  ["/account/wishlist", "Your wishlist", "Return to the pieces you have saved.", Heart],
  ["/account/bag", "Shopping bag", "Review your selected pieces.", ShoppingBag],
  ["/account/tickets", "Raise a ticket", "Get help from our support team.", Ticket],
];

export default function AccountDashboard() {
  return (
    <AccountPageShell eyebrow="YOUR THREADRARE SPACE" title="Good to see you." description="A considered overview of your orders, details and shopping journey.">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {stats.map(([label, value, Icon]) => (
          <div key={label} className="border border-[#e8e1d8] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <p className="text-[8px] font-bold tracking-[0.16em] text-[#817a71]">{label}</p>
              <Icon size={17} className="text-[#a88a63]" strokeWidth={1.5} />
            </div>
            <p className="mt-5 font-serif text-4xl text-[#211f1c]">{value}</p>
            <p className="mt-2 text-[9px] text-[#9b948b]">Your account activity</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-8 xl:grid-cols-[1.4fr_0.8fr]">
        <section>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[9px] font-bold tracking-[0.2em] text-[#a88a63]">YOUR SHOPPING JOURNEY</p>
              <h2 className="mt-2 font-serif text-2xl">Recent orders</h2>
            </div>
            <Link to="/account/orders" className="text-[9px] font-bold tracking-wider text-[#98784e]">VIEW ALL ↗</Link>
          </div>
          <div className="flex min-h-[230px] flex-col items-center justify-center border border-dashed border-[#dcd3c7] bg-white px-6 text-center">
            <Package size={27} strokeWidth={1.2} className="text-[#a88a63]" />
            <h3 className="mt-4 font-serif text-xl">Your story starts here.</h3>
            <p className="mt-2 max-w-[280px] text-[11px] leading-6 text-[#898177]">Your orders will appear here once you make your first purchase.</p>
            <Link to="/shop" className="mt-5 border-b border-[#a88a63] pb-1 text-[9px] font-bold tracking-[0.15em]">EXPLORE THE COLLECTION</Link>
          </div>
        </section>

        <section>
          <p className="text-[9px] font-bold tracking-[0.2em] text-[#a88a63]">ACCOUNT SHORTCUTS</p>
          <h2 className="mt-2 font-serif text-2xl">Make it yours.</h2>
          <div className="mt-5 divide-y divide-[#e8e1d8] border-y border-[#e8e1d8] bg-white">
            {actions.map(([path, title, desc, Icon]) => (
              <Link key={path} to={path} className="group flex items-center gap-4 px-4 py-4 transition hover:bg-[#f5f0e9]">
                <Icon size={18} className="shrink-0 text-[#a88a63]" strokeWidth={1.5} />
                <span className="min-w-0 flex-1">
                  <b className="block text-[11px] font-semibold">{title}</b>
                  <small className="mt-1 block text-[9px] text-[#8c857b]">{desc}</small>
                </span>
                <ArrowUpRight size={14} className="text-[#a88a63] transition group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </AccountPageShell>
  );
}
