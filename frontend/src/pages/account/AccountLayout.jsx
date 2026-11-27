import { Link } from "react-router-dom";

export default function AccountLayout({ eyebrow, title, accent, description, children, footer }) {
  return (
    <main className="min-h-[78vh] bg-[#fbf8f3] px-5 py-12 text-[#201d1a] sm:py-16">
      <section className="mx-auto w-full max-w-[440px]">
        <Link to="/" className="mb-10 inline-block font-serif text-[27px] font-semibold tracking-[-0.07em]">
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
      </section>
    </main>
  );
}
