import { useState } from "react";
import { MapPin, Plus } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

export default function MyAddresses() {
  const [adding, setAdding] = useState(false);
  return (
    <AccountPageShell eyebrow="DELIVERY DETAILS" title="Your addresses." description="Keep your delivery destinations organised and ready for your next order.">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-[11px] text-[#817a71]">No saved addresses yet.</p>
        <button onClick={() => setAdding(!adding)} className="flex items-center gap-2 bg-[#211f1c] px-5 py-3 text-[9px] font-bold tracking-widest text-white hover:bg-[#a88a63]"><Plus size={14}/> ADD ADDRESS</button>
      </div>
      {adding && (
        <form onSubmit={(e) => { e.preventDefault(); setAdding(false); }} className="mt-6 grid max-w-2xl gap-4 border border-[#e8e1d8] bg-white p-6 sm:grid-cols-2">
          {["Full name","Phone number","House / Flat / Street","Area / Locality","City","State","PIN code"].map((x) => <label key={x} className="text-[9px] font-bold tracking-wider text-[#77716b]">{x.toUpperCase()}<input required placeholder={x} className="mt-2 h-11 w-full border border-[#e5ddd2] px-3 text-[11px] font-normal outline-none focus:border-[#a88a63]"/></label>)}
          <button className="bg-[#211f1c] px-5 py-3 text-[9px] font-bold tracking-widest text-white sm:col-span-2">SAVE ADDRESS</button>
        </form>
      )}
      {!adding && <div className="mt-6 flex min-h-[210px] max-w-2xl flex-col items-center justify-center border border-dashed border-[#dcd3c7] bg-white p-8 text-center"><MapPin size={26} className="text-[#a88a63]"/><h2 className="mt-3 font-serif text-xl">No addresses saved</h2><p className="mt-2 text-[10px] text-[#898177]">Your saved delivery addresses will appear here.</p></div>}
    </AccountPageShell>
  );
}
