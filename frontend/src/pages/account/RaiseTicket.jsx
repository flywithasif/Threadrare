import { useState } from "react";
import { Ticket } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

export default function RaiseTicket() {
  const [category, setCategory] = useState("Order related");
  return (
    <AccountPageShell eyebrow="WE ARE HERE TO HELP" title="Raise a ticket." description="Tell us what you need help with. Our support team will be able to review your request once support services are connected.">
      <form onSubmit={(e) => e.preventDefault()} className="max-w-2xl border border-[#e8e1d8] bg-white p-6 sm:p-9">
        <Ticket size={24} className="mb-6 text-[#a88a63]" strokeWidth={1.4}/>
        <label className="mb-5 block text-[9px] font-bold tracking-widest text-[#77716b]">WHAT CAN WE HELP YOU WITH?
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-2 h-12 w-full border border-[#e5ddd2] bg-white px-3 text-[11px] font-normal outline-none focus:border-[#a88a63]">
            {["Order related","Payment issue","Delivery issue","Return or exchange","Product enquiry","Other"].map(x => <option key={x}>{x}</option>)}
          </select>
        </label>
        <label className="mb-5 block text-[9px] font-bold tracking-widest text-[#77716b]">ORDER ID (OPTIONAL)
          <input placeholder="Enter order reference" className="mt-2 h-12 w-full border border-[#e5ddd2] px-3 text-[11px] font-normal outline-none focus:border-[#a88a63]"/>
        </label>
        <label className="block text-[9px] font-bold tracking-widest text-[#77716b]">DESCRIBE YOUR ISSUE
          <textarea required rows={5} placeholder="Tell us how we can help..." className="mt-2 w-full resize-y border border-[#e5ddd2] p-3 text-[11px] font-normal outline-none focus:border-[#a88a63]"/>
        </label>
        <button className="mt-6 bg-[#211f1c] px-7 py-4 text-[9px] font-bold tracking-widest text-white hover:bg-[#a88a63]">SUBMIT REQUEST</button>
      </form>
    </AccountPageShell>
  );
}
