import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import AccountPageShell from "./AccountPageShell";

export default function MyWishlist() {
  return (
    <AccountPageShell eyebrow="YOUR SAVED EDIT" title="The wishlist." description="A collection of pieces you would like to come back to.">
      <div className="flex min-h-[280px] flex-col items-center justify-center border border-dashed border-[#dcd3c7] bg-white p-8 text-center">
        <Heart size={29} className="text-[#a88a63]" strokeWidth={1.3}/>
        <h2 className="mt-4 font-serif text-2xl">Keep the pieces you love.</h2>
        <p className="mt-2 text-[11px] text-[#898177]">Your wishlist is waiting for its first addition.</p>
        <Link to="/shop" className="mt-6 border-b border-[#a88a63] pb-1 text-[9px] font-bold tracking-widest">EXPLORE THE COLLECTION</Link>
      </div>
    </AccountPageShell>
  );
}
