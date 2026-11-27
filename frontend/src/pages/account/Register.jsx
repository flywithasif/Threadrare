import { useState } from "react";
import { Link } from "react-router-dom";
import { UserRound, Mail, Phone, LockKeyhole, Eye, EyeOff, ArrowRight } from "lucide-react";
import AccountLayout from "./AccountLayout";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const password = form.elements.password.value;
    const confirm = form.elements.confirmPassword.value;

    if (password !== confirm) {
      form.elements.confirmPassword.setCustomValidity("Passwords do not match.");
      form.reportValidity();
      return;
    }
    form.elements.confirmPassword.setCustomValidity("");
  }

  return (
    <AccountLayout
      image="https://images.unsplash.com/photo-1780566759977-ff8b5d53731c?auto=format&fit=crop&w=1600&q=85"
      imageAlt="THREADRARE registration fashion editorial"
      eyebrow="JOIN THE THREADRARE COMMUNITY"
      title="Create your"
      accent=" account."
      description="A more personal shopping experience starts here. Create your account in a few simple steps."
      footer={<>Already have an account? <Link to="/login" className="font-semibold text-[#98784e] hover:text-[#201d1a]">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="register-name" className="mb-2 block text-[9px] font-bold tracking-[0.13em]">FULL NAME</label>
          <div className="flex h-12 items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
            <UserRound size={16} className="ml-4 shrink-0 text-[#9b9388]" />
            <input id="register-name" name="name" required autoComplete="name" placeholder="Your full name" className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
          </div>
        </div>

        <div>
          <label htmlFor="register-email" className="mb-2 block text-[9px] font-bold tracking-[0.13em]">EMAIL ADDRESS</label>
          <div className="flex h-12 items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
            <Mail size={16} className="ml-4 shrink-0 text-[#9b9388]" />
            <input id="register-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
          </div>
        </div>

        <div>
          <label htmlFor="register-phone" className="mb-2 block text-[9px] font-bold tracking-[0.13em]">PHONE NUMBER</label>
          <div className="flex h-12 items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
            <Phone size={16} className="ml-4 shrink-0 text-[#9b9388]" />
            <input id="register-phone" name="phone" type="tel" required autoComplete="tel" placeholder="Your phone number" className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
          </div>
        </div>

        <div>
          <label htmlFor="register-password" className="mb-2 block text-[9px] font-bold tracking-[0.13em]">CREATE PASSWORD</label>
          <div className="flex h-12 items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
            <LockKeyhole size={16} className="ml-4 shrink-0 text-[#9b9388]" />
            <input id="register-password" name="password" type={showPassword ? "text" : "password"} required minLength={8} autoComplete="new-password" placeholder="At least 8 characters" className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
            <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility" className="mr-4 text-[#9b9388]">{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
          </div>
        </div>

        <div>
          <label htmlFor="register-confirm" className="mb-2 block text-[9px] font-bold tracking-[0.13em]">CONFIRM PASSWORD</label>
          <div className="flex h-12 items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
            <LockKeyhole size={16} className="ml-4 shrink-0 text-[#9b9388]" />
            <input id="register-confirm" name="confirmPassword" type={showConfirm ? "text" : "password"} required minLength={8} autoComplete="new-password" placeholder="Re-enter your password" onChange={(event) => event.currentTarget.setCustomValidity("")} className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
            <button type="button" onClick={() => setShowConfirm(!showConfirm)} aria-label="Toggle confirm password visibility" className="mr-4 text-[#9b9388]">{showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}</button>
          </div>
        </div>

        <label className="flex items-start gap-2 pt-1 text-[10px] leading-5 text-[#77716b]">
          <input type="checkbox" required className="mt-1 h-3.5 w-3.5 accent-[#a88a63]" />
          I agree to the <Link to="/policies/terms" className="font-semibold text-[#98784e]">Terms & Conditions</Link> and <Link to="/policies/privacy" className="font-semibold text-[#98784e]">Privacy Policy</Link>.
        </label>

        <button type="submit" className="flex h-[49px] w-full items-center justify-center gap-3 bg-[#211e1a] text-[10px] font-bold tracking-[0.16em] text-white transition hover:bg-[#a88a63]">
          CREATE ACCOUNT <ArrowRight size={15} />
        </button>
      </form>
    </AccountLayout>
  );
}

