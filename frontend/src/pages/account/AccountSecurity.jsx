import { ShieldCheck, LockKeyhole } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

export default function AccountSecurity() {
  return (
    <AccountPageShell eyebrow="YOUR PRIVACY" title="Account security." description="Keep your account details and sign-in information under control.">
      <div className="max-w-2xl divide-y divide-[#e8e1d8] border border-[#e8e1d8] bg-white">
        <div className="flex items-center gap-4 p-6">
          <ShieldCheck className="text-[#a88a63]" size={23}/>
          <div><h2 className="text-[12px] font-semibold">Account protection</h2><p className="mt-1 text-[10px] text-[#898177]">Security settings will be available when authentication is connected.</p></div>
        </div>
        <div className="flex items-center gap-4 p-6">
          <LockKeyhole className="text-[#a88a63]" size={23}/>
          <div><h2 className="text-[12px] font-semibold">Password management</h2><p className="mt-1 text-[10px] text-[#898177]">Use Forgot Password to preview the OTP recovery interface.</p></div>
        </div>
      </div>
    </AccountPageShell>
  );
}
