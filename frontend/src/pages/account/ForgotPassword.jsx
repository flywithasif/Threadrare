import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail, ArrowRight, ArrowLeft, ShieldCheck,
  LockKeyhole, Eye, EyeOff
} from "lucide-react";
import AccountLayout from "./AccountLayout";

export default function ForgotPassword() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const navigate = useNavigate();

  const fieldClass = "h-[49px] w-full border border-[#e4ddd3] bg-white px-4 text-[12px] outline-none focus:border-[#a88a63] placeholder:text-[#aaa39a]";

  function requestOtp(event) {
    event.preventDefault();
    // Connect the registered-email OTP API here.
  }

  function verifyOtp(event) {
    event.preventDefault();
    // Connect the OTP verification API here.
  }

  function updatePassword(event) {
    event.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
    // Connect the password-reset API here.
  }

  return (
    <AccountLayout
      image="/images/threadrare-login.jpg"
      imageAlt="THREADRARE login fashion editorial"
      eyebrow="ACCOUNT RECOVERY"
      title="Reset your"
      accent=" password."
      description="Securely recover access to your THREADRARE account using a one-time verification code."
      footer={
        <Link to="/login" className="inline-flex items-center gap-2 font-semibold text-[#98784e] hover:text-[#201d1a]">
          <ArrowLeft size={13} /> Back to sign in
        </Link>
      }
    >
      <div className="mb-7 flex items-center gap-2">
        {[1, 2, 3].map((number) => (
          <div key={number} className={`h-[3px] flex-1 ${step >= number ? "bg-[#a88a63]" : "bg-[#e8e1d8]"}`} />
        ))}
      </div>

      {step === 1 && (
        <form onSubmit={requestOtp} className="space-y-5">
          <div>
            <label className="mb-2 block text-[9px] font-bold tracking-[0.13em]">REGISTERED EMAIL ADDRESS</label>
            <div className="flex h-[49px] items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
              <Mail size={16} className="ml-4 shrink-0 text-[#9b9388]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]"
              />
            </div>
          </div>

          <button type="submit" className="flex h-[49px] w-full items-center justify-center gap-3 bg-[#211e1a] text-[10px] font-bold tracking-[0.14em] text-white transition hover:bg-[#a88a63]">
            SEND OTP <ArrowRight size={15} />
          </button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={verifyOtp} className="space-y-5">
          <div className="flex items-start gap-3 border border-[#e8e1d8] bg-white p-4">
            <ShieldCheck size={19} className="mt-0.5 shrink-0 text-[#a88a63]" />
            <p className="text-[11px] leading-6 text-[#77716b]">
              Enter the 6-digit verification code sent to <strong className="text-[#201d1a]">{email}</strong>.
            </p>
          </div>

          <div>
            <label className="mb-2 block text-[9px] font-bold tracking-[0.13em]">6-DIGIT OTP</label>
            <input
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              pattern="[0-9]{6}"
              maxLength={6}
              required
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="— — — — — —"
              className={`${fieldClass} text-center text-[19px] font-semibold tracking-[0.5em]`}
            />
          </div>

          <button type="submit" className="flex h-[49px] w-full items-center justify-center gap-3 bg-[#211e1a] text-[10px] font-bold tracking-[0.14em] text-white transition hover:bg-[#a88a63]">
            VERIFY OTP <ArrowRight size={15} />
          </button>

          <button type="button" onClick={() => setStep(1)} className="w-full text-[10px] text-[#98784e] hover:underline">
            Change email address
          </button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={updatePassword} className="space-y-5">
          <div>
            <label className="mb-2 block text-[9px] font-bold tracking-[0.13em]">NEW PASSWORD</label>
            <div className="flex h-[49px] items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
              <LockKeyhole size={16} className="ml-4 shrink-0 text-[#9b9388]" />
              <input
                type={showPassword ? "text" : "password"}
                required minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="h-full w-full bg-transparent px-3 text-[12px] outline-none"
              />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="mr-4 text-[#9b9388]">
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-[9px] font-bold tracking-[0.13em]">CONFIRM NEW PASSWORD</label>
            <div className="flex h-[49px] items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
              <LockKeyhole size={16} className="ml-4 shrink-0 text-[#9b9388]" />
              <input
                type={showConfirm ? "text" : "password"}
                required minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter your password"
                className="h-full w-full bg-transparent px-3 text-[12px] outline-none"
              />
              <button type="button" onClick={() => setShowConfirm(!showConfirm)} className="mr-4 text-[#9b9388]">
                {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          <button type="submit" className="flex h-[49px] w-full items-center justify-center gap-3 bg-[#211e1a] text-[10px] font-bold tracking-[0.14em] text-white transition hover:bg-[#a88a63]">
            UPDATE PASSWORD <ArrowRight size={15} />
          </button>
        </form>
      )}
    </AccountLayout>
  );
}
