import { Link } from "react-router-dom";

export default function FooterPageShell({ eyebrow, title, description }) {
  return (
    <main className="min-h-[65vh] bg-[#f3f1ec] px-5 py-16 text-[#211f1c] sm:px-10 sm:py-24 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-12 flex items-center gap-3">
          <span className="h-px w-9 bg-[#9b8061]" />
          <span className="text-[9px] font-bold tracking-[0.28em] text-[#927655]">
            {eyebrow}
          </span>
        </div>

        <h1 className="max-w-[1000px] text-[clamp(44px,7vw,88px)] font-medium leading-[0.95] tracking-[-0.075em]">
          {title}
          <span className="font-serif italic font-normal text-[#a58b69]">.</span>
        </h1>

        <p className="mt-8 max-w-[650px] text-[14px] leading-8 text-[#77736c]">
          {description}
        </p>

        <div className="mt-16 border-t border-[#d9d3c9] pt-6">
          <Link
            to="/"
            className="text-[9px] font-bold tracking-[0.2em] text-[#927655] transition hover:text-[#211f1c]"
          >
            BACK TO THREADRARE HOME ↗
          </Link>
        </div>
      </div>
    </main>
  );
}
