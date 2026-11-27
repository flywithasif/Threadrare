import { Link } from "react-router-dom";

export default function AccountLayout({
  eyebrow, title, accent, description, children, footer, image, imageAlt
}) {
  return (
    <main className="min-h-[75vh] bg-[#fbf8f3] text-[#201d1a] lg:grid lg:min-h-[calc(100vh-130px)] lg:grid-cols-2">
      <aside className="relative hidden min-h-[680px] overflow-hidden bg-[#24221f] lg:block">
        <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/15" />

        <div className="absolute left-12 top-12 z-10">
          <Link to="/" className="font-serif text-[30px] font-semibold tracking-[-0.07em] text-white">
            THREADRARE<span className="text-[#c1a47e]">.</span>
          </Link>
          <p className="mt-2 text-[9px] tracking-[0.32em] text-white/70">MADE FOR YOUR OWN WAY</p>
        </div>

        <div className="absolute bottom-14 left-12 right-12 z-10 max-w-[480px] text-white">
          <p className="mb-4 text-[9px] font-semibold tracking-[0.3em] text-[#d2b58e]">THE THREADRARE EDIT</p>
          <h2 className="font-serif text-5xl leading-[1.12] tracking-[-0.04em] xl:text-6xl">
            {imageAlt === "THREADRARE login fashion editorial" ? (
              <>Good to have<br />you <i className="text-[#d2b58e]">back.</i></>
            ) : (
              <>Find your style.<br /><i className="text-[#d2b58e]">Make it yours.</i></>
            )}
          </h2>
          <p className="mt-5 max-w-[350px] text-[12px] leading-7 text-white/75">
            Thoughtfully considered essentials for people who make their own rules.
          </p>
        </div>
      </aside>

      <section className="flex items-center justify-center px-5 py-10 sm:px-10 lg:px-12 xl:px-20">
        <div className="w-full max-w-[440px]">
          <Link to="/" className="mb-8 inline-block font-serif text-[27px] font-semibold tracking-[-0.07em] lg:hidden">
            THREADRARE<span className="text-[#a88a63]">.</span>
          </Link>
          <div className="mb-8">
            <p className="mb-3 text-[9px] font-bold tracking-[0.32em] text-[#a88a63]">{eyebrow}</p>
            <h1 className="font-serif text-[38px] font-semibold leading-tight tracking-[-0.04em] sm:text-[42px]">
              {title}<span className="text-[#a88a63]">{accent}</span>
            </h1>
            <p className="mt-3 max-w-[390px] text-[12px] leading-6 text-[#77716b]">{description}</p>
          </div>
          {children}
          <div className="mt-8 border-t border-[#e8e1d8] pt-6 text-center text-[11px] text-[#77716b]">
            {footer}
          </div>
        </div>
      </section>
    </main>
  );
}
