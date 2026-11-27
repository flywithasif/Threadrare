import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, LockKeyhole, Eye, EyeOff, ArrowRight, ShieldCheck, Headphones } from "lucide-react";
import AccountLayout from "./AccountLayout";

export default function Login() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);

  function handleSubmit(event) {
    event.preventDefault();
    localStorage.setItem("threadrare_demo_session", "active");
    navigate("/account", { replace: true });
  }

  return (
    <AccountLayout
      image="https://images.unsplash.com/photo-1754473397061-e18dc1091855?auto=format&fit=crop&w=1600&q=85"
      imageAlt="THREADRARE login fashion editorial"
      eyebrow="THE THREADRARE EXPERIENCE"
      title="Welcome back"
      accent="."
      description="Sign in to manage your orders, save your favourites and continue discovering your style."
      footer={<>New to THREADRARE? <Link to="/register" className="font-semibold text-[#98784e] hover:text-[#201d1a]">Create an account</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="login-email" className="mb-2 block text-[9px] font-bold tracking-[0.13em]">EMAIL ADDRESS</label>
          <div className="flex h-[49px] items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
            <Mail size={16} className="ml-4 shrink-0 text-[#9b9388]" />
            <input id="login-email" type="email" required autoComplete="email" placeholder="you@example.com" className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="login-password" className="text-[9px] font-bold tracking-[0.13em]">PASSWORD</label>
            <Link to="/forgot-password" className="text-[10px] font-medium text-[#98784e] hover:underline">Forgot password?</Link>
          </div>
          <div className="flex h-[49px] items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
            <LockKeyhole size={16} className="ml-4 shrink-0 text-[#9b9388]" />
            <input id="login-password" type={showPassword ? "text" : "password"} required autoComplete="current-password" placeholder="Enter your password" className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="mr-4 text-[#9b9388]">
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </div>

        <label className="flex cursor-pointer items-center gap-2 text-[10px] text-[#77716b]">
          <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="h-3.5 w-3.5 accent-[#a88a63]" />
          Remember me
        </label>

        <button type="submit" className="flex h-[49px] w-full items-center justify-center gap-3 bg-[#211e1a] text-[10px] font-bold tracking-[0.16em] text-white transition hover:bg-[#a88a63]">
          SIGN IN <ArrowRight size={15} />
        </button>
      </form>

      <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[#e8e1d8] pt-6">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-[#f1ebe2] text-[#98784e]"><ShieldCheck size={17} /></span>
          <span><b className="block text-[9px]">SECURE ACCESS</b><small className="text-[9px] text-[#8b847b]">Your account matters</small></span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center bg-[#f1ebe2] text-[#98784e]"><Headphones size={17} /></span>
          <span><b className="block text-[9px]">HERE TO HELP</b><small className="text-[9px] text-[#8b847b]">Customer support</small></span>
        </div>
      </div>
    </AccountLayout>
  );
}


