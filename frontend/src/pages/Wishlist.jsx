import React from "react";
import { Heart, ShoppingBag, Trash2, ArrowRight, X } from "lucide-react";

const getProductId = (product) =>
  product?._id ?? product?.id ?? product?.slug ?? product?.name ?? product?.title;

const getProductName = (product) =>
  product?.name ?? product?.title ?? product?.productName ?? "Untitled product";

const getProductImage = (product) => {
  const images = product?.images;
  if (Array.isArray(images) && images.length) {
    return typeof images[0] === "string" ? images[0] : images[0]?.url ?? images[0]?.src;
  }
  return product?.image ?? product?.imageUrl ?? product?.thumbnail ?? product?.thumbnailUrl ?? "";
};

const getProductPrice = (product) =>
  product?.salePrice ?? product?.discountPrice ?? product?.price ?? product?.sellingPrice ?? 0;

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

export default function Wishlist({ wishlist = [], setWishlist, setCart }) {
  const items = Array.isArray(wishlist) ? wishlist : [];

  const removeItem = (product) => {
    const id = getProductId(product);
    setWishlist?.((current) =>
      (Array.isArray(current) ? current : []).filter(
        (item) => getProductId(item) !== id
      )
    );
  };

  const moveToBag = (product) => {
    if (!setCart) return;

    setCart((current) => {
      const cartItems = Array.isArray(current) ? current : [];
      const id = getProductId(product);
      const alreadyAdded = cartItems.some(
        (item) => getProductId(item?.product ?? item) === id
      );

      if (alreadyAdded) {
        return cartItems.map((item) => {
          const existingProduct = item?.product ?? item;
          if (getProductId(existingProduct) !== id) return item;

          if (item?.product) {
            return { ...item, quantity: (item.quantity ?? 1) + 1 };
          }
          return { ...item, quantity: (item.quantity ?? 1) + 1 };
        });
      }

      return [...cartItems, product];
    });

    removeItem(product);
  };

  const clearWishlist = () => setWishlist?.([]);

  return (
    <main className="min-h-screen bg-[#f8f7f4] text-[#24231f]">
      <section className="mx-auto max-w-[1440px] px-5 pb-20 pt-10 sm:px-8 lg:px-14 lg:pt-16">
        <div className="mb-8 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#99958c]">
          <span>Home</span>
          <span>/</span>
          <span className="text-[#39372f]">Wishlist</span>
        </div>

        <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#dedbd3] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9b8060]">
              Your personal edit
            </p>
            <h1 className="font-serif text-5xl font-normal tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Saved pieces<span className="text-[#a58a69]">.</span>
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#77736b]">
              The pieces you love, all in one place. Keep your favourites close
              and make them yours when the time feels right.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs tracking-wide text-[#77736b]">
            <Heart size={15} strokeWidth={1.5} />
            <span>{items.length} {items.length === 1 ? "SAVED PIECE" : "SAVED PIECES"}</span>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex min-h-[440px] flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#dedbd3]">
              <Heart size={30} strokeWidth={1} className="text-[#a58a69]" />
            </div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a58a69]">
              A little space for love
            </p>
            <h2 className="font-serif text-3xl font-normal tracking-tight sm:text-4xl">
              Nothing saved. Yet.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#858078]">
              When something catches your eye, tap the heart and it will be
              waiting here for you.
            </p>
            <a
              href="/collections"
              className="mt-8 inline-flex items-center gap-3 bg-[#292821] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#9b8060]"
            >
              Explore collections <ArrowRight size={15} />
            </a>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-xs text-[#858078]">
                Your considered collection
              </p>
              <button
                type="button"
                onClick={clearWishlist}
                className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#77736b] transition hover:text-[#a34f43]"
              >
                <Trash2 size={13} /> Clear all
              </button>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
              {items.map((product, index) => {
                const image = getProductImage(product);
                const id = getProductId(product);

                return (
                  <article
                    key={id ?? index}
                    className="group min-w-0"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-[#eeece6]">
                      {image ? (
                        <img
                          src={image}
                          alt={getProductName(product)}
                          loading="lazy"
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.045]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-widest text-[#aaa59a]">
                          THREADRARE
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => removeItem(product)}
                        aria-label={`Remove ${getProductName(product)} from wishlist`}
                        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#f8f7f4]/95 text-[#292821] shadow-sm transition hover:bg-[#292821] hover:text-white"
                      >
                        <X size={16} strokeWidth={1.5} />
                      </button>
                    </div>

                    <div className="pt-4">
                      <p className="mb-2 text-[9px] font-medium uppercase tracking-[0.2em] text-[#a18b6e]">
                        {product?.category?.name ?? product?.category ?? "THREADRARE EDIT"}
                      </p>
                      <h3 className="line-clamp-2 min-h-[40px] font-serif text-lg font-normal leading-6 text-[#292821] sm:text-xl">
                        {getProductName(product)}
                      </h3>
                      <p className="mt-2 text-sm font-medium tracking-wide">
                        {formatPrice(getProductPrice(product))}
                      </p>

                      <button
                        type="button"
                        onClick={() => moveToBag(product)}
                        className="mt-4 flex w-full items-center justify-center gap-2 border border-[#c9c4b9] px-3 py-3 text-[9px] font-semibold uppercase tracking-[0.16em] transition hover:border-[#292821] hover:bg-[#292821] hover:text-white sm:text-[10px]"
                      >
                        <ShoppingBag size={14} strokeWidth={1.5} />
                        Move to bag
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}

        <div className="mt-20 border-t border-[#dedbd3] pt-8 text-center">
          <p className="font-serif text-2xl italic text-[#77736b] sm:text-3xl">
            Keep what speaks to you.
          </p>
          <p className="mt-3 text-[9px] uppercase tracking-[0.24em] text-[#aaa49a]">
            THREADRARE — A more considered wardrobe
          </p>
        </div>
      </section>
    </main>
  );
}
