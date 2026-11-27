import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search, Heart, ShoppingBag, UserRound,
  Menu, X, ArrowUpRight
} from "lucide-react";

const navItems = [
  { label: "MEN T-SHIRTS", path: "/collections/men", anchor: "men-tshirts" },
  { label: "WOMEN T-SHIRTS", path: "/collections/women", anchor: "women-tshirts" },
  { label: "PRINTED T-SHIRTS", path: "/collections/printed", anchor: "printed-tshirts" },
  { label: "NEW ARRIVALS", path: "/collections/new-arrivals", anchor: "new-arrivals" },
  { label: "TRENDING", path: "/collections/trending", anchor: "trending" },
  { label: "CUSTOM PRINTED", path: "/collections/custom-printed", anchor: "custom-printed" },
  { label: "BULK PRINTED T-SHIRTS", path: "/collections/bulk-printed", anchor: "bulk-printed" },
];

export default function Navbar({ wishlistCount = 0, cartCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMobileOpen(false);

  const submitSearch = (event) => {
    event.preventDefault();
    navigate(`/shop?search=${encodeURIComponent(searchText.trim())}`);
    setMobileSearchOpen(false);
    closeMenu();
  };

  return (
    <>
      {/* Announcement Bar */}
      <div className="flex min-h-[38px] items-center justify-center bg-[#171717] px-3 py-2 text-center text-[9px] font-medium tracking-[0.18em] text-white sm:text-[10px]">
        THE NEW STANDARD OF EVERYDAY WEAR
        <span className="mx-3 text-white/40">—</span>
        <Link to="/shop" className="transition hover:text-[#c4a47e]">
          DISCOVER THE COLLECTION
        </Link>
      </div>

      <header className="sticky top-0 z-50 bg-white">
        {/* Main E-commerce Header */}
        <div className="border-b border-black/[0.08]">
          <div className="threadrare-header-grid mx-auto grid min-h-[112px] max-w-[1600px] grid-cols-[1fr_auto] items-center gap-4 px-5 py-5 sm:px-8 lg:min-h-[116px] lg:gap-8 lg:px-10 xl:px-12">

            {/* Brand */}
            <Link
              to="/"
              onClick={closeMenu}
              className="flex w-fit items-center gap-1 whitespace-nowrap text-[27px] font-extrabold tracking-[-0.09em] sm:text-[30px] lg:text-[32px]"
            >
              THREADRARE<span className="text-[#a58b69]">.</span>
            </Link>

            {/* Desktop Search */}
            <form
              onSubmit={submitSearch}
              className="threadrare-header-search hidden h-[54px] w-full min-w-0 overflow-hidden rounded-md border border-black/20 bg-white transition focus-within:border-[#a58b69] lg:flex"
            >
              <input
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                placeholder="Search for t-shirts, collections..."
                className="min-w-0 flex-1 bg-transparent px-5 text-[13px] outline-none placeholder:text-[#999]"
                aria-label="Search products"
              />
              <button
                type="submit"
                className="flex min-w-[135px] items-center justify-center gap-2 bg-[#171717] px-5 text-[11px] font-semibold tracking-[0.12em] text-white transition hover:bg-[#a58b69]"
              >
                <Search size={18} />
                SEARCH
              </button>
            </form>

            {/* Account / Wishlist / Cart */}
            <div className="threadrare-header-actions flex items-center justify-end gap-4 sm:gap-6 lg:gap-7">

              {/* Mobile Search */}
              <button
                type="button"
                onClick={() => {
                  setMobileSearchOpen(!mobileSearchOpen);
                  setMobileOpen(false);
                }}
                aria-label="Search"
                className="transition hover:text-[#76512f] lg:hidden"
              >
                {mobileSearchOpen ? <X size={21} /> : <Search size={21} />}
              </button>

              {/* Account */}
              <Link
                to="/register"
                className="hidden items-center gap-3 transition hover:text-[#76512f] sm:flex"
              >
                <UserRound size={27} strokeWidth={1.6} />
                <span className="hidden xl:block">
                  <span className="block text-[10px] text-[#888]">
                    Hello, Sign in
                  </span>
                  <span className="mt-0.5 block text-[13px] font-semibold">
                    Account
                  </span>
                </span>
              </Link>

              {/* Wishlist */}
              <Link
                to="/wishlist"
                className="flex items-center gap-2.5 transition hover:text-[#76512f]"
              >
                <span className="relative">
                  <Heart size={27} strokeWidth={1.6} />
                  {wishlistCount > 0 && (
                    <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#a58b69] px-1 text-[9px] text-white">
                      {wishlistCount}
                    </span>
                  )}
                </span>
                <span className="hidden xl:block">
                  <span className="block text-[10px] text-[#888]">Saved</span>
                  <span className="mt-0.5 block text-[13px] font-semibold">
                    Wishlist
                  </span>
                </span>
              </Link>

              {/* Cart */}
              <Link
                to="/cart"
                className="flex items-center gap-2.5 transition hover:text-[#76512f]"
              >
                <span className="relative">
                  <ShoppingBag size={27} strokeWidth={1.6} />
                  <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#a58b69] px-1 text-[9px] text-white">
                    {cartCount}
                  </span>
                </span>
                <span className="hidden xl:block">
                  <span className="block text-[10px] text-[#888]">Your items</span>
                  <span className="mt-0.5 block text-[13px] font-semibold">
                    Cart
                  </span>
                </span>
              </Link>

              {/* Mobile Menu */}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(!mobileOpen);
                  setMobileSearchOpen(false);
                }}
                aria-label="Toggle navigation"
                className="flex items-center justify-center lg:hidden"
              >
                {mobileOpen ? <X size={23} /> : <Menu size={23} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        {mobileSearchOpen && (
          <form
            onSubmit={submitSearch}
            className="flex items-center gap-2 border-b border-black/10 bg-white p-4 lg:hidden"
          >
            <input
              autoFocus
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Search t-shirts and collections..."
              className="h-12 min-w-0 flex-1 border border-black/20 px-4 text-sm outline-none focus:border-[#a58b69]"
            />
            <button
              type="submit"
              className="flex h-12 items-center gap-2 bg-black px-4 text-[10px] font-bold tracking-widest text-white"
            >
              <Search size={17} />
              SEARCH
            </button>
          </form>
        )}

        {/* Desktop Category Navigation */}
        <nav className="hidden border-b border-black/10 lg:block">
          <div
            className="mx-auto flex min-h-[58px] w-full max-w-[1760px] items-center justify-between gap-4 px-10"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                className="group relative flex-shrink-0 whitespace-nowrap py-5 text-[10px] font-bold tracking-[0.12em] text-[#292929] transition-colors hover:text-[#76512f]"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#76512f] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </nav>

        {/* Mobile Category Menu */}
        {mobileOpen && (
          <div className="absolute left-0 top-full z-50 max-h-[calc(100vh-100px)] w-full overflow-y-auto border-t border-black/10 bg-white px-6 pb-8 shadow-xl lg:hidden">
            <div className="flex items-center justify-between border-b border-black/10 py-5">
              <span className="text-[10px] font-bold tracking-[0.2em] text-[#888]">
                SHOP BY CATEGORY
              </span>
              <span className="text-[9px] tracking-[0.16em] text-[#aaa]">
                THREADRARE
              </span>
            </div>

            <nav>
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  onClick={closeMenu}
                  className="group flex items-center justify-between border-b border-black/10 py-5"
                >
                  <span className="text-[11px] font-bold tracking-[0.14em] transition-colors group-hover:text-[#76512f]">
                    {item.label}
                  </span>
                  <ArrowUpRight size={16} className="text-[#999]" />
                </Link>
              ))}
            </nav>

            <div className="grid grid-cols-2 gap-3 pt-6">
              <Link
                to="/register"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 border border-black/15 py-4 text-[9px] font-bold tracking-widest"
              >
                <UserRound size={15} />
                MY ACCOUNT
              </Link>

              <Link
                to="/wishlist"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 border border-black/15 py-4 text-[9px] font-bold tracking-widest"
              >
                <Heart size={15} />
                WISHLIST
              </Link>
            </div>

            <Link
              to="/cart"
              onClick={closeMenu}
              className="mt-3 flex items-center justify-center gap-2 bg-black py-4 text-[9px] font-bold tracking-widest text-white"
            >
              <ShoppingBag size={15} />
              SHOPPING BAG ({cartCount})
            </Link>
          </div>
        )}
      </header>
    </>
  );
}









