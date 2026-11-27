import { Link } from "react-router-dom";
import { ArrowLeft, UserRound } from "lucide-react";

export default function AccountHeader() {
  return (
    <header className="flex items-center justify-between border-b border-[#e9e2d8] bg-[#fbf8f3] px-5 py-5 sm:px-8">
      <Link to="/" className="font-serif text-[23px] font-semibold tracking-[-0.07em]">
        THREADRARE<span className="text-[#a88a63]">.</span>
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/" className="hidden items-center gap-2 text-[10px] text-[#77716b] hover:text-black sm:flex">
          <ArrowLeft size={13} /> CONTINUE SHOPPING
        </Link>
        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e5ddd2] text-[#98784e]">
          <UserRound size={16} />
        </span>
      </div>
    </header>
  );
}
