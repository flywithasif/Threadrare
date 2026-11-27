import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Package, MapPin, UserRound, Heart,
  ShoppingBag, Ticket, ShieldCheck, LogOut, ArrowUpRight
} from "lucide-react";

const groups = [
  {
    title: "YOUR ACCOUNT",
    links: [
      ["/account", "Overview", LayoutDashboard],
      ["/account/orders", "My orders", Package],
      ["/account/track-order", "Track an order", MapPin],
    ],
  },
  {
    title: "PERSONAL DETAILS",
    links: [
      ["/account/profile", "Edit profile", UserRound],
      ["/account/addresses", "My addresses", MapPin],
      ["/account/security", "Account security", ShieldCheck],
    ],
  },
  {
    title: "YOUR SELECTION",
    links: [
      ["/account/wishlist", "Wishlist", Heart],
      ["/account/bag", "Shopping bag", ShoppingBag],
    ],
  },
  {
    title: "ASSISTANCE",
    links: [
      ["/account/tickets", "Support tickets", Ticket],
    ],
  },
];

export default function AccountSidebar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("threadrare_demo_session");
    navigate("/login", { replace: true });
  }

  return (
    <aside className="bg-[#211f1c] text-white lg:min-h-[calc(100vh-100px)]">
      <div className="border-b border-white/10 px-7 py-8">
        <p className="text-[9px] tracking-[0.28em] text-[#b99a70]">THREADRARE / ACCOUNT</p>
        <h2 className="mt-3 font-serif text-2xl">Your space.</h2>
        <p className="mt-2 text-[11px] text-white/45">A little more personal.</p>
      </div>

      <nav className="px-4 py-5">
        {groups.map((group) => (
          <div key={group.title} className="mb-6">
            <p className="mb-3 px-3 text-[8px] font-bold tracking-[0.2em] text-[#b99a70]">{group.title}</p>
            <div className="space-y-1">
              {group.links.map(([path, label, Icon]) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/account"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-3 text-[11px] transition ${
                      isActive ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <Icon size={15} strokeWidth={1.6} />
                  <span>{label}</span>
                  <ArrowUpRight className="ml-auto opacity-40" size={12} />
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-5">
        <button onClick={logout} className="flex w-full items-center gap-3 px-3 py-3 text-[10px] font-bold tracking-[0.14em] text-white/60 transition hover:text-white">
          <LogOut size={15} /> SIGN OUT
        </button>
      </div>
    </aside>
  );
}
