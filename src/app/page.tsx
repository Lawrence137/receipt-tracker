import Link from "next/link";

const features = [
  { title: "Snap and extract", body: "Upload a receipt photo and Risiti reads the merchant, date and total for you." },
  { title: "Auto-categorized", body: "Expenses are sorted into categories so tax time is painless." },
  { title: "Export anywhere", body: "Download clean CSV reports for your accountant in one click." },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
        <span className="text-xl font-bold text-emerald-700">Risiti</span>
        <nav className="flex items-center gap-4 text-sm">
          <Link href="/login" className="text-slate-600 hover:text-slate-900">Log in</Link>
          <Link href="/signup" className="rounded-lg bg-emerald-600 px-4 py-2 font-medium text-white hover:bg-emerald-700">
            Get started
          </Link>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Receipts in. Tax-ready books out.
          </h1>
          <p className="mt-5 text-lg text-slate-600">
            Expense tracking built for freelancers. Snap a photo, and Risiti does the data entry.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/signup" className="rounded-lg bg-emerald-600 px-6 py-3 font-medium text-white hover:bg-emerald-700">
              Start free
            </Link>
            <Link href="/dashboard" className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium hover:bg-slate-100">
              View demo
            </Link>
          </div>
        </section>

        <section className="mx-auto grid max-w-5xl gap-6 px-6 pb-24 sm:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{f.body}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
