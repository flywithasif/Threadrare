import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";
import AccountLayout from "./AccountLayout";

export default function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <AccountLayout
      eyebrow="ACCOUNT RECOVERY"
      title="Forgot your"
      accent=" password?"
      description="It happens. Enter the email address linked to your account and follow the next steps to regain access."
      footer={<Link to="/login" className="inline-flex items-center gap-2 font-semibold text-[#98784e] hover:text-[#201d1a]"><ArrowLeft size={13} /> Back to sign in</Link>}
    >
      {submitted ? (
        <div className="border border-[#e4ddd3] bg-white p-6 text-center">
          <CheckCircle2 size={30} className="mx-auto text-[#98784e]" />
          <h2 className="mt-4 font-serif text-[23px]">Check your inbox</h2>
          <p className="mt-2 text-[11px] leading-6 text-[#77716b]">If an account exists with that email, password reset instructions will be sent once this form is connected to the account service.</p>
          <button type="button" onClick={() => setSubmitted(false)} className="mt-5 text-[10px] font-bold tracking-widest text-[#98784e] hover:underline">TRY ANOTHER EMAIL</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="forgot-email" className="mb-2 block text-[9px] font-bold tracking-[0.13em]">EMAIL ADDRESS</label>
            <div className="flex h-[49px] items-center border border-[#e4ddd3] bg-white focus-within:border-[#a88a63]">
              <Mail size={16} className="ml-4 shrink-0 text-[#9b9388]" />
              <input id="forgot-email" type="email" required autoComplete="email" placeholder="you@example.com" className="h-full w-full bg-transparent px-3 text-[12px] outline-none placeholder:text-[#aaa39a]" />
            </div>
          </div>
          <button type="submit" className="flex h-[49px] w-full items-center justify-center gap-3 bg-[#211e1a] text-[10px] font-bold tracking-[0.16em] text-white transition hover:bg-[#a88a63]">
            SEND RESET INSTRUCTIONS <ArrowRight size={15} />
          </button>
        </form>
      )}
    </AccountLayout>
  );
}
