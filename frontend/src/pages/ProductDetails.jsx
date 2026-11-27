import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  RotateCcw,
  ChevronRight,
  Check,
  Gift,
} from "lucide-react";
import { products } from "../data/products";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const formatPrice = (price) =>
  Number(price || 0).toLocaleString("en-IN");

export default function ProductDetails({
  wishlist = [],
  setWishlist = () => {},
  setCart = () => {},
}) {
  const { slug } = useParams();

  const product = products.find(
    (item) => item.slug === slug
  );

  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [activeTab, setActiveTab] = useState("description");

  // THREADRARE_PURCHASE_EXPERIENCE
  const [pincode, setPincode] = useState("");
  const [pincodeMessage, setPincodeMessage] = useState("");
  const [couponCopied, setCouponCopied] = useState(false);

  const checkPincode = () => {
    if (!/^[1-9][0-9]{5}$/.test(pincode)) {
      setPincodeMessage("Please enter a valid 6-digit pincode.");
      return;
    }
    setPincodeMessage("Pincode format verified. Delivery availability will be confirmed at checkout.");
  };

  const copyCoupon = async () => {
    try {
      await navigator.clipboard.writeText("THREAD100");
      setCouponCopied(true);
    } catch {
      setCouponCopied(false);
    }
  };

  // THREADRARE_DEMO_GALLERY
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomEnabled, setZoomEnabled] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const galleryImages = product
    ? [
        product.image,
        "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85",
      ].filter(Boolean)
    : [];

  const handleZoomMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = Math.max(
      0,
      Math.min(100, ((event.clientX - rect.left) / rect.width) * 100)
    );

    const y = Math.max(
      0,
      Math.min(100, ((event.clientY - rect.top) / rect.height) * 100)
    );

    setZoomPosition({ x, y });
    setZoomEnabled(true);
  };

  if (!product) {
    return (
      <main className="flex min-h-[65vh] flex-col items-center justify-center bg-[#faf9f6] px-6 text-center">
        <p className="text-[10px] font-bold tracking-[0.3em] text-[#9b8061]">
          THREADRARE
        </p>
        <h1 className="mt-5 font-serif text-4xl">
          Product not found.
        </h1>
        <p className="mt-3 text-sm text-[#89867f]">
          This product may no longer be available.
        </p>
        <Link
          to="/shop"
          className="mt-8 bg-[#191916] px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-white"
        >
          EXPLORE COLLECTION
        </Link>
      </main>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  const originalPrice = Number(
    product.originalPrice || product.price
  );

  const discount =
    originalPrice > product.price
      ? Math.round(
          ((originalPrice - product.price) / originalPrice) * 100
        )
      : 0;

  const relatedProducts = products
    .filter(
      (item) =>
        item.id !== product.id &&
        (
          item.gender === product.gender ||
          item.productType === product.productType ||
          item.category === product.category
        )
    )
    .slice(0, 4);

  const toggleWishlist = () => {
    setWishlist((current) =>
      current.includes(product.id)
        ? current.filter((id) => id !== product.id)
        : [...current, product.id]
    );
  };

  const addToBag = () => {
    if (!selectedSize) {
      setAdded(false);
      return;
    }

    setCart((current) => current + quantity);
    setAdded(true);
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#191916]">
      {/* BREADCRUMB */}
      <div className="mx-auto flex max-w-[1600px] items-center gap-2 px-5 py-6 text-[9px] tracking-[0.12em] text-[#89867f] sm:px-10 lg:px-16">
        <Link to="/" className="hover:text-black">HOME</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-black">SHOP</Link>
        <ChevronRight size={12} />
        <span className="truncate text-[#191916]">
          {product.name?.toUpperCase()}
        </span>
      </div>

      {/* PRODUCT MAIN */}
      <section className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-20 sm:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-16">
        {/* IMAGE GALLERY - THREADRARE DEMO GALLERY */}
        <div className="min-w-0 lg:sticky lg:top-6 lg:self-start">
          <div
            className="group relative overflow-hidden bg-[#efeee9]"
            onMouseMove={handleZoomMove}
            onMouseLeave={() => setZoomEnabled(false)}
          >
            <div
              className="aspect-[4/5] overflow-hidden"
              onClick={() => setLightboxOpen(true)}
              role="button"
              tabIndex={0}
              aria-label="Open large product image preview"
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setLightboxOpen(true);
                }
              }}
            >
              <img
                src={galleryImages[activeImageIndex] || product.image}
                alt={`${product.name} - image ${activeImageIndex + 1}`}
                className="h-full w-full cursor-crosshair object-cover"
              />

              {/* Desktop magnifying lens */}
              {zoomEnabled && (
                <div
                  className="pointer-events-none absolute z-20 hidden h-28 w-40 rounded-md border-2 border-white bg-white/20 shadow-2xl ring-1 ring-black/20 lg:block"
                  style={{
                    left: `${zoomPosition.x}%`,
                    top: `${zoomPosition.y}%`,
                    transform: "translate(-50%, -50%)",
                    backgroundImage: `url("${galleryImages[activeImageIndex] || product.image}")`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "350%",
                    backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                  }}
                />
              )}

              <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-2 bg-[#faf9f6]/90 px-3 py-2 text-[9px] tracking-wider text-[#191916]">
                <span>⌕</span>
                <span className="hidden lg:inline">MOVE TO ZOOM</span>
                <span className="lg:hidden">TAP TO EXPAND</span>
              </div>
            </div>

            {product.tag && (
              <span className="absolute left-4 top-4 bg-[#faf9f6] px-4 py-3 text-[8px] font-bold tracking-[0.2em]">
                {product.tag}
              </span>
            )}

            <button
              type="button"
              onClick={toggleWishlist}
              aria-label="Toggle wishlist"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#faf9f6]"
            >
              <Heart
                size={19}
                strokeWidth={1.5}
                className={
                  isWishlisted
                    ? "fill-[#9b8061] text-[#9b8061]"
                    : ""
                }
              />
            </button>
          </div>

          {/* Image thumbnails */}
          <div className="mt-4 grid grid-cols-5 gap-2 sm:gap-3">
            {galleryImages.map((image, index) => (
              <button
                key={`${product.id}-gallery-${index}`}
                type="button"
                onClick={() => {
                  setActiveImageIndex(index);
                  setZoomEnabled(false);
                }}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={activeImageIndex === index}
                className={`aspect-[3/4] overflow-hidden border-2 bg-[#efeee9] transition-all ${
                  activeImageIndex === index
                    ? "border-[#9b8061] opacity-100"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          <p className="mt-4 text-center text-[9px] tracking-[0.2em] text-[#89867f]">
            THREADRARE / CONSIDERED EVERYDAY WEAR
          </p>
        </div>

        {/* Full-screen image preview */}
        {lightboxOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Product image preview"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close image preview"
              className="absolute right-5 top-5 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white text-black text-2xl"
            >
              ×
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={(event) => {
                event.stopPropagation();
                setActiveImageIndex((current) =>
                  (current - 1 + galleryImages.length) % galleryImages.length
                );
              }}
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white"
            >
              ‹
            </button>

            <img
              src={galleryImages[activeImageIndex] || product.image}
              alt={`${product.name} enlarged preview`}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[85vh] max-w-[85vw] object-contain"
            />

            <button
              type="button"
              aria-label="Next image"
              onClick={(event) => {
                event.stopPropagation();
                setActiveImageIndex((current) =>
                  (current + 1) % galleryImages.length
                );
              }}
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-2xl text-white"
            >
              ›
            </button>

            <p className="absolute bottom-5 text-[10px] tracking-[0.2em] text-white/70">
              IMAGE {activeImageIndex + 1} / {galleryImages.length}
            </p>
          </div>
        )}
        {/* PRODUCT INFORMATION */}
        <div className="flex flex-col pt-2 lg:pt-8">
          <p className="text-[9px] font-bold tracking-[0.28em] text-[#9b8061]">
            {product.category || "THREADRARE COLLECTION"}
          </p>

          <h1 className="mt-5 font-serif text-4xl font-normal leading-tight tracking-[-0.04em] sm:text-5xl lg:text-[54px]">
            {product.name}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-xl font-semibold">
              ₹{formatPrice(product.price)}
            </span>

            {discount > 0 && (
              <>
                <span className="text-sm text-[#99958d] line-through">
                  ₹{formatPrice(originalPrice)}
                </span>
                <span className="text-[10px] font-bold tracking-wider text-[#9b8061]">
                  {discount}% OFF
                </span>
              </>
            )}
          </div>

          {/* THREADRARE DEMO RATING + PROMOTIONS */}
          <section className="mt-7 space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <div className="flex items-center gap-1 text-[#c28b39]" aria-label="Sample rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="text-xl">★</span>
                ))}
              </div>
              <span className="text-sm font-bold text-[#574632]">4.8/5</span>
              <span className="text-xs text-[#89867f]">Sample rating · Demo data</span>
              <span className="rounded-full bg-[#eaf4ec] px-3 py-2 text-[10px] font-bold text-[#28784b]">
                ↗ FEATURED
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-[#edf2fa] px-4 py-3 text-sm font-semibold text-[#344a70]">
                <span className="text-lg">◎</span>
                <span>Popular collection</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-[#fff0ed] px-4 py-3 text-sm font-semibold text-[#a93225]">
                <span className="text-lg">◷</span>
                <span>Limited-time demo offer</span>
              </div>
            </div>
          </section>

          <div className="mt-7 h-px bg-[#dedbd3]" />

          {/* WELCOME OFFER */}
          <section className="mt-5 rounded-xl border border-dashed border-[#d6cbb9] bg-[#f5f1e9] p-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-[#191916] px-3 py-2 text-[9px] font-bold tracking-wider text-white">
                WELCOME OFFER
              </span>
              <span className="text-sm font-bold text-[#9b8061]">
                Flat ₹100 OFF
              </span>
              <span className="text-xs text-[#77746e]">
                Sample coupon promotion
              </span>
            </div>
          </section>

          {/* COUPON CARDS */}
          <section className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e8e4dc] bg-white p-4">
              <p className="text-[9px] font-bold tracking-wider text-[#9b8061]">
                WELCOME · DEMO OFFER
              </p>
              <p className="mt-2 text-lg font-bold">Flat ₹100 OFF</p>
              <p className="mt-1 text-xs text-[#89867f]">Sample coupon for new customers</p>
              <button
                type="button"
                onClick={copyCoupon}
                className="mt-4 border border-dashed border-[#9b8061] px-3 py-2 text-xs font-bold text-[#9b8061]"
              >
                {couponCopied ? "COPIED" : "COPY THREAD100"}
              </button>
            </div>

            <div className="rounded-2xl border border-[#e8e4dc] bg-white p-4">
              <p className="text-[9px] font-bold tracking-wider text-[#9b8061]">
                PREPAID · DEMO OFFER
              </p>
              <p className="mt-2 text-lg font-bold">Extra savings</p>
              <p className="mt-1 text-xs text-[#89867f]">
                Payment offers can be displayed here when verified
              </p>
              <span className="mt-4 inline-block text-[10px] font-bold text-[#89867f]">
                OFFER PREVIEW
              </span>
            </div>
          </section>

          <p className="mt-7 text-[9px] font-bold tracking-[0.2em]">
            PRODUCT DESCRIPTION
          </p>

          <p className="mt-3 max-w-[520px] text-[13px] leading-8 text-[#77746e]">
            {product.description ||
              `${product.name} from the THREADRARE collection. Discover considered everyday style and effortless versatility.`}
          </p>

          {/* COLOR */}
          <div className="mt-8">
            <p className="text-[9px] font-bold tracking-[0.2em]">
              COLOUR
            </p>
            <div className="mt-4 flex items-center gap-3">
              <span className="h-7 w-7 rounded-full border border-[#c9c4ba] bg-[#e8e5de]" />
              <span className="text-xs text-[#77746e]">
                {product.color || "As shown"}
              </span>
            </div>
          </div>

          {/* SIZE */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-bold tracking-[0.2em]">
                SELECT SIZE
              </p>
              <span className="text-[9px] text-[#89867f]">
                STANDARD SIZES
              </span>
            </div>

            <div className="mt-4 grid grid-cols-6 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    setSelectedSize(size);
                    setAdded(false);
                  }}
                  className={`flex h-12 items-center justify-center border text-[10px] font-semibold transition-colors ${
                    selectedSize === size
                      ? "border-[#191916] bg-[#191916] text-white"
                      : "border-[#dedbd3] hover:border-[#191916]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            {!selectedSize && (
              <p className="mt-3 text-[10px] text-[#89867f]">
                Please select a size before adding to bag.
              </p>
            )}
          </div>

          {/* QUANTITY */}
          <div className="mt-8">
            <p className="text-[9px] font-bold tracking-[0.2em]">
              QUANTITY
            </p>

            <div className="mt-4 flex h-12 w-36 items-center justify-between border border-[#dedbd3]">
              <button
                type="button"
                aria-label="Decrease quantity"
                disabled={quantity <= 1}
                onClick={() =>
                  setQuantity((value) => Math.max(1, value - 1))
                }
                className="flex h-full w-11 items-center justify-center disabled:opacity-30"
              >
                <Minus size={14} />
              </button>

              <span className="text-xs font-semibold">{quantity}</span>

              <button
                type="button"
                aria-label="Increase quantity"
                disabled={quantity >= 10}
                onClick={() =>
                  setQuantity((value) => Math.min(10, value + 1))
                }
                className="flex h-full w-11 items-center justify-center disabled:opacity-30"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          {/* ADD TO BAG */}
          <button
            type="button"
            onClick={addToBag}
            className="mt-8 flex min-h-[56px] w-full items-center justify-center gap-3 bg-[#191916] px-6 text-[10px] font-bold tracking-[0.2em] text-white transition-colors hover:bg-[#9b8061]"
          >
            {added ? <Check size={17} /> : <ShoppingBag size={17} />}
            {added ? "ADDED TO BAG" : "ADD TO BAG"}
          </button>

          {added && (
            <p className="mt-3 text-center text-xs text-[#66805f]">
              {quantity} item(s) added. Your header bag count has been updated.
            </p>
          )}

          {/* THREADRARE DELIVERY CHECKER */}
          <section className="mt-8 rounded-2xl border border-[#d9bd83] bg-[#f7f3eb] p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <Truck size={25} className="text-[#9b8061]" />
              <div>
                <h3 className="text-sm font-bold">Get estimated delivery information</h3>
                <p className="mt-1 text-xs text-[#77746e]">
                  Enter your pincode to validate its format
                </p>
              </div>
            </div>

            <div className="mt-5 flex gap-2 rounded-xl border border-[#d0c8bb] bg-white p-2">
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={pincode}
                onChange={(event) => {
                  setPincode(event.target.value.replace(/\D/g, "").slice(0, 6));
                  setPincodeMessage("");
                }}
                placeholder="Enter 6-digit pincode"
                aria-label="Delivery pincode"
                className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none"
              />
              <button
                type="button"
                onClick={checkPincode}
                className="rounded-lg bg-[#267b50] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#195f3c]"
              >
                CHECK
              </button>
            </div>

            {pincodeMessage && (
              <p className="mt-3 text-xs leading-5 text-[#77746e]" role="status">
                {pincodeMessage}
              </p>
            )}

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <Gift size={22} className="shrink-0 text-[#191916]" />
                <div>
                  <p className="text-xs font-bold">Special offers</p>
                  <p className="mt-1 text-[10px] text-[#89867f]">Check available promotions</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Truck size={22} className="shrink-0 text-[#191916]" />
                <div>
                  <p className="text-xs font-bold">Delivery details</p>
                  <p className="mt-1 text-[10px] text-[#89867f]">Confirmed at checkout</p>
                </div>
              </div>
            </div>
          </section>

          {/* TRUST BENEFIT CARDS */}
          <section className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-[#e8e4dc] bg-white p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3e9e6] text-xl text-[#9b3026]">♢</span>
              <div>
                <p className="text-sm font-bold">Secure Shopping</p>
                <p className="mt-1 text-xs text-[#89867f]">Protected checkout experience</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#e8e4dc] bg-white p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3e9e6] text-xl text-[#9b3026]">↺</span>
              <div>
                <p className="text-sm font-bold">Returns & Exchanges</p>
                <p className="mt-1 text-xs text-[#89867f]">Read the applicable return policy</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#e8e4dc] bg-white p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3e9e6] text-xl text-[#9b3026]">✧</span>
              <div>
                <p className="text-sm font-bold">Quality Focused</p>
                <p className="mt-1 text-xs text-[#89867f]">Explore product details</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-[#e8e4dc] bg-white p-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f3e9e6] text-xl text-[#9b3026]">♡</span>
              <div>
                <p className="text-sm font-bold">Everyday Comfort</p>
                <p className="mt-1 text-xs text-[#89867f]">Discover the collection</p>
              </div>
            </div>
          </section>
          {/* SERVICE INFORMATION */}
          <div className="mt-9 border-y border-[#dedbd3]">
            <div className="flex items-center gap-4 border-b border-[#dedbd3] py-5">
              <Truck size={19} strokeWidth={1.4} />
              <div>
                <p className="text-[10px] font-bold tracking-wider">
                  DELIVERY INFORMATION
                </p>
                <p className="mt-1 text-[10px] text-[#89867f]">
                  Delivery availability and timelines will be confirmed during checkout.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 border-b border-[#dedbd3] py-5">
              <ShieldCheck size={19} strokeWidth={1.4} />
              <div>
                <p className="text-[10px] font-bold tracking-wider">
                  SECURE SHOPPING
                </p>
                <p className="mt-1 text-[10px] text-[#89867f]">
                  Shop with confidence at THREADRARE.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 py-5">
              <RotateCcw size={19} strokeWidth={1.4} />
              <div>
                <p className="text-[10px] font-bold tracking-wider">
                  RETURNS & EXCHANGES
                </p>
                <Link
                  to="/policies/cancellation-returns"
                  className="mt-1 inline-block text-[10px] text-[#89867f] underline underline-offset-4"
                >
                  Read our return policy
                </Link>
              </div>
            </div>
          </div>

          {/* PRODUCT DETAILS TABS */}
          <div className="mt-9">
            <div className="flex gap-7 border-b border-[#dedbd3]">
              {[
                ["description", "DESCRIPTION"],
                ["details", "DETAILS"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveTab(key)}
                  className={`pb-4 text-[9px] font-bold tracking-[0.18em] ${
                    activeTab === key
                      ? "border-b border-[#191916] text-[#191916]"
                      : "text-[#99958d]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {activeTab === "description" ? (
              <p className="py-5 text-xs leading-7 text-[#77746e]">
                {product.description ||
                  `${product.name} is part of the THREADRARE collection.`}
              </p>
            ) : (
              <div className="space-y-3 py-5 text-xs text-[#77746e]">
                <p>Product: {product.name}</p>
                <p>Category: {product.category || "THREADRARE"}</p>
                <p>Colour: {product.color || "As shown"}</p>
                <p>Brand: {product.brand || "THREADRARE"}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#e5e1d9] px-5 py-16 sm:px-10 lg:px-16">
          <div className="mx-auto max-w-[1600px]">
            <p className="text-[9px] font-bold tracking-[0.28em] text-[#9b8061]">
              THE THREADRARE EDIT
            </p>

            <div className="mt-4 flex items-end justify-between gap-4">
              <h2 className="font-serif text-3xl sm:text-5xl">
                You may also like<span className="italic text-[#9b8061]">.</span>
              </h2>
              <Link
                to="/shop"
                className="hidden border-b border-black pb-2 text-[9px] font-bold tracking-[0.16em] sm:block"
              >
                VIEW ALL
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-9 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="group min-w-0"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#efeee9]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <p className="mt-4 text-[8px] tracking-[0.16em] text-[#9b8061]">
                    {item.category}
                  </p>
                  <h3 className="mt-2 text-xs font-semibold sm:text-sm">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-xs font-semibold">
                    ₹{formatPrice(item.price)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}




