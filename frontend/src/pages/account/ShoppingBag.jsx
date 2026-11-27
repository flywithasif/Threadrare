import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

export default function ShoppingBagPage() {
  return (
    <AccountPageShell eyebrow="YOUR SELECTION" title="Shopping bag." description="Review your selected pieces before making them yours.">
      <div className="flex min-h-[280px] flex-col items-center justify-center border border-dashed border-[#dcd3c7] bg-white p-8 text-center">
        <ShoppingBag size={29} className="text-[#a88a63]" strokeWidth={1.3}/>
        <h2 className="mt-4 font-serif text-2xl">Your bag is taking a breather.</h2>
        <p className="mt-2 text-[11px] text-[#898177]">Pieces you add to your bag will appear here.</p>
        <Link to="/shop" className="mt-6 bg-[#211f1c] px-7 py-4 text-[9px] font-bold tracking-widest text-white hover:bg-[#a88a63]">CONTINUE SHOPPING</Link>
      </div>
    </AccountPageShell>
  );
}
