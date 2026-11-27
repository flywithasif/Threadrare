import { useState } from "react";
import { Search, Truck } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

export default function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  return (
    <AccountPageShell eyebrow="DELIVERY JOURNEY" title="Track your order." description="Keep up with your delivery. Enter your order reference to look up its progress.">
      <div className="max-w-2xl border border-[#e8e1d8] bg-white p-6 sm:p-9">
        <Truck size={25} className="text-[#a88a63]" strokeWidth={1.4}/>
        <h2 className="mt-5 font-serif text-2xl">Where is your order?</h2>
        <p className="mt-2 text-[11px] leading-6 text-[#817a71]">Enter your order ID to view shipment information.</p>
        <form onSubmit={(e) => e.preventDefault()} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <input value={orderId} onChange={(e) => setOrderId(e.target.value)} placeholder="e.g. TR-000001" className="h-12 min-w-0 flex-1 border border-[#e5ddd2] px-4 text-[11px] outline-none focus:border-[#a88a63]"/>
          <button className="flex h-12 items-center justify-center gap-2 bg-[#211f1c] px-6 text-[9px] font-bold tracking-widest text-white hover:bg-[#a88a63]"><Search size={14}/> LOOK UP</button>
        </form>
        <p className="mt-4 text-[9px] text-[#a0988e]">Order tracking will be available when connected to the order service.</p>
      </div>
    </AccountPageShell>
  );
}
