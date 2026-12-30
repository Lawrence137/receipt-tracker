import Link from "next/link";
import NavLink from "@/components/nav-link";
import { ReceiptsProvider } from "@/components/receipts-provider";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/receipts", label: "Receipts" },
  { href: "/dashboard/upload", label: "Upload" },
  { href: "/dashboard/settings", label: "Settings" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="border-b border-slate-200 bg-white p-4 md:w-56 md:border-b-0 md:border-r">
        <Link href="/" className="mb-4 block text-xl font-bold text-emerald-700">Risiti</Link>
        <nav className="flex gap-1 md:flex-col">
          {links.map((l) => (
            <NavLink key={l.href} {...l} />
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-6 md:p-10">
        <ReceiptsProvider>{children}</ReceiptsProvider>
      </main>
    </div>
  );
}