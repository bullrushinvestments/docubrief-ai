import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "/dashboard", active: true },
  { label: "Documents", href: "/dashboard/documents", active: false },
  { label: "Summaries", href: "/dashboard/summaries", active: false },
  { label: "Usage", href: "/dashboard/usage", active: false },
  { label: "Settings", href: "/dashboard/settings", active: false },
];

const documents = [
  {
    title: "Q3 Market Analysis",
    pages: 42,
    date: "Oct 18, 2024",
    status: "Completed",
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Product Requirements v2",
    pages: 18,
    date: "Oct 15, 2024",
    status: "Processing",
    tone: "bg-blue-50 text-primary",
  },
  {
    title: "Customer Interview Notes",
    pages: 27,
    date: "Oct 11, 2024",
    status: "Completed",
    tone: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Board Meeting Brief",
    pages: 12,
    date: "Oct 08, 2024",
    status: "Completed",
    tone: "bg-emerald-50 text-emerald-700",
  },
];

const stats = [
  { label: "Documents processed", value: "128", detail: "+12 this week" },
  { label: "Pages summarized", value: "3,482", detail: "Avg 27 pages/doc" },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background text-text">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                DocuBrief AI
              </p>
              <h1 className="mt-2 text-2xl font-bold text-text">Dashboard</h1>
            </div>
            <nav className="space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    item.active
                      ? "bg-primary text-white shadow-sm"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.active && (
                    <span className="h-2 w-2 rounded-full bg-white" />
                  )}
                </Link>
              ))}
            </nav>
            <div className="mt-10 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-semibold text-text">Pro Tip</p>
              <p className="mt-2">
                Drag & drop a PDF or DOCX to summarize in seconds.
              </p>
            </div>
          </aside>

          <section className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Welcome back
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-text">
                    Your DocuBrief workspace
                  </h2>
                  <p className="mt-1 text-slate-600">
                    Track summaries, monitor usage, and start new documents.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-secondary"
                >
                  + New Document
                </button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-text">
                    Document history
                  </h3>
                  <Link
                    href="/dashboard/documents"
                    className="text-sm font-semibold text-primary hover:text-secondary"
                  >
                    View all
                  </Link>
                </div>
                <div className="mt-6 space-y-4">
                  {documents.map((doc) => (
                    <div
                      key={doc.title}
                      className="flex flex-col gap-3 rounded-xl border border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <p className="text-base font-semibold text-text">
                          {doc.title}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {doc.pages} pages • {doc.date}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${doc.tone}`}
                      >
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-text">Usage stats</h3>
                  <div className="mt-6 space-y-4">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl bg-slate-50 p-4"
                      >
                        <p className="text-sm font-semibold text-slate-500">
                          {stat.label}
                        </p>
                        <p className="mt-2 text-2xl font-bold text-text">
                          {stat.value}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {stat.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-primary/10 via-white to-background p-6 shadow-sm">
                  <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    Weekly goal
                  </p>
                  <p className="mt-2 text-2xl font-bold text-text">
                    18 of 25 docs
                  </p>
                  <div className="mt-4 h-2 w-full rounded-full bg-slate-200">
                    <div className="h-2 w-[72%] rounded-full bg-primary" />
                  </div>
                  <p className="mt-3 text-sm text-slate-600">
                    Keep summarizing to unlock your next milestone.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
