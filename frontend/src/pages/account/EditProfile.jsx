import AccountPageShell from "./AccountPageShell";

export default function EditProfile() {
  return (
    <AccountPageShell eyebrow="PERSONAL DETAILS" title="Your profile." description="The details that make your THREADRARE account yours.">
      <form onSubmit={(e) => e.preventDefault()} className="max-w-2xl border border-[#e8e1d8] bg-white p-6 sm:p-9">
        <div className="grid gap-5 sm:grid-cols-2">
          {[["Full name","Your name"],["Email address","you@example.com"],["Phone number","Your phone number"],["Date of birth","DD / MM / YYYY"]].map(([label, placeholder]) => (
            <label key={label} className="block">
              <span className="mb-2 block text-[9px] font-bold tracking-widest text-[#77716b]">{label.toUpperCase()}</span>
              <input placeholder={placeholder} className="h-12 w-full border border-[#e5ddd2] px-4 text-[11px] outline-none focus:border-[#a88a63]"/>
            </label>
          ))}
        </div>
        <p className="mt-5 text-[9px] text-[#9b948b]">Profile changes will be saved when account services are connected.</p>
        <button className="mt-6 bg-[#211f1c] px-7 py-4 text-[9px] font-bold tracking-widest text-white hover:bg-[#a88a63]">SAVE CHANGES</button>
      </form>
    </AccountPageShell>
  );
}
