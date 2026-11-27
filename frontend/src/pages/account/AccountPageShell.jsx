import AccountHeader from "../../components/account/AccountHeader";
import AccountSidebar from "../../components/account/AccountSidebar";

export default function AccountPageShell({ eyebrow, title, description, children }) {
  return (
    <div className="min-h-screen bg-[#fbf8f3]">
      <AccountHeader />
      <div className="mx-auto grid max-w-[1700px] lg:grid-cols-[265px_minmax(0,1fr)]">
        <AccountSidebar />
        <main className="min-w-0 px-5 py-9 sm:px-8 lg:px-12 lg:py-12">
          <div className="mb-9">
            <p className="mb-3 text-[9px] font-bold tracking-[0.28em] text-[#a88a63]">{eyebrow}</p>
            <h1 className="font-serif text-4xl tracking-[-0.04em] text-[#211f1c] sm:text-5xl">{title}</h1>
            <p className="mt-3 text-[12px] leading-6 text-[#817a71]">{description}</p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
