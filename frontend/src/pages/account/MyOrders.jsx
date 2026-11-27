import { Link } from "react-router-dom";
import { PackageSearch } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

export default function MyOrders() {
  return (
    <AccountPageShell eyebrow="YOUR PURCHASES" title="My orders." description="Every order, all in one place. Review purchases and keep track of what is on its way.">
      <div className="mb-6 flex flex-wrap gap-2">
        {["All orders", "In progress", "Delivered", "Cancelled"].map((x, i) => (
          <span key={x} className={`border px-4 py-2 text-[9px] ${i === 0 ? "border-[#211f1c] bg-[#211f1c] text-white" : "border-[#e5ddd2] bg-white text-[#77716b]"}`}>{x}</span>
        ))}
      </div>
      <div className="flex min-h-[300px] flex-col items-center justify-center border border-dashed border-[#dcd3c7] bg-white p-8 text-center">
        <PackageSearch size={30} className="text-[#a88a63]" strokeWidth={1.3}/>
        <h2 className="mt-4 font-serif text-2xl">No orders just yet.</h2>
        <p className="mt-2 max-w-sm text-[11px] leading-6 text-[#898177]">When you place an order, its details, status and invoice will be available here.</p>
        <Link to="/shop" className="mt-6 bg-[#211f1c] px-7 py-4 text-[9px] font-bold tracking-[0.16em] text-white hover:bg-[#a88a63]">DISCOVER THREADRARE</Link>
      </div>
    </AccountPageShell>
  );
}
