import Link from "next/link";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "For personal use and quick summaries.",
    features: [
      "5 documents per month",
      "10 pages per document",
      "Basic summaries",
      "Standard processing",
      "Community support",
    ],
    cta: "Start Free",
    ctaLink: "/signup",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    description: "For teams and power users who need scale.",
    features: [
      "Unlimited documents",
      "Unlimited pages",
      "Advanced AI summaries",
      "Priority processing",
      "Export to PDF, DOCX, TXT",
      "Citation mapping",
      "API access",
    ],
    cta: "Upgrade to Pro",
    ctaLink: "https://buy.stripe.com/8x214p4FO9Agg6a4dl7Vm0t",
    highlight: true,
  },
];

const comparison = [
  { label: "Documents per month", free: "5", pro: "Unlimited" },
  { label: "Pages per document", free: "10", pro: "Unlimited" },
  { label: "Summary engine", free: "Basic", pro: "Advanced AI" },
  { label: "Processing speed", free: "Standard", pro: "Priority" },
  { label: "Exports", free: "PDF", pro: "PDF, DOCX, TXT" },
  { label: "Support", free: "Community", pro: "Priority" },
];

const faqs = [
  {
    question: "Can I cancel Pro anytime?",
    answer: "Yes. Your Pro plan can be canceled at any time with no hidden fees.",
  },
  {
    question: "What happens if I hit the Free limit?",
    answer:
      "You can upgrade to Pro instantly or wait for your monthly quota to reset.",
  },
  {
    question: "Do you store my documents?",
    answer:
      "Documents are processed securely and stored only to provide your summaries.",
  },
  {
    question: "Do you offer team or enterprise plans?",
    answer:
      "Yes. Contact us for bulk seats, custom limits, or private deployments.",
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background text-text">
      <section className="relative overflow-hidden border-b border-slate-200 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.18),transparent_40%),radial-gradient(circle_at_top_right,rgba(16,185,129,0.16),transparent_45%)]">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              DocuBrief AI Pricing
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              Simple plans that grow with your document load
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Start free and upgrade only when you need unlimited documents and
              priority processing.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/signup"
                className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-secondary"
              >
                Get Started Free
              </Link>
              <Link
                href="/contact"
                className="rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl border p-8 shadow-sm ${
                tier.highlight
                  ? "border-primary bg-primary text-white shadow-primary/30"
                  : "border-slate-200 bg-white"
              }`}
            >
              {tier.highlight && (
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                  Most Popular
                </span>
              )}
              <h2 className="mt-4 text-2xl font-semibold">{tier.name}</h2>
              <p
                className={`mt-2 text-sm ${
                  tier.highlight ? "text-white/80" : "text-slate-600"
                }`}
              >
                {tier.description}
              </p>
              <div className="mt-6 flex items-end gap-2">
                <span className="text-4xl font-bold">{tier.price}</span>
                <span
                  className={`text-sm ${
                    tier.highlight ? "text-white/80" : "text-slate-500"
                  }`}
                >
                  {tier.period}
                </span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span
                      className={`mt-1 inline-block h-2 w-2 rounded-full ${
                        tier.highlight ? "bg-white" : "bg-primary"
                      }`}
                    />
                    <span
                      className={tier.highlight ? "text-white/90" : "text-slate-600"}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href={tier.ctaLink}
                className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition ${
                  tier.highlight
                    ? "bg-white text-primary hover:bg-slate-100"
                    : "bg-primary text-white hover:bg-secondary"
                }`}
              >
                {tier.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-3xl font-bold">Compare plans</h2>
            <p className="mt-3 text-slate-600">
              See how Free and Pro stack up feature by feature.
            </p>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 font-semibold text-slate-700">
                    Feature
                  </th>
                  <th className="px-6 py-4 font-semibold text-slate-700">Free</th>
                  <th className="px-6 py-4 font-semibold text-slate-700">Pro</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-t border-slate-200">
                    <td className="px-6 py-4 font-medium text-slate-700">
                      {row.label}
                    </td>
                    <td className="px-6 py-4 text-slate-600">{row.free}</td>
                    <td className="px-6 py-4 text-slate-600">{row.pro}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl font-bold">FAQ</h2>
            <p className="mt-3 text-slate-600">
              Everything you need to know before getting started.
            </p>
          </div>
          <div className="space-y-6">
            {faqs.map((item) => (
              <div
                key={item.question}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <h3 className="text-base font-semibold">{item.question}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">
            Ready to summarize without limits?
          </h2>
          <p className="mt-3 text-lg text-white/80">
            Upgrade to Pro for unlimited documents, advanced AI, and priority
            processing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-primary transition hover:bg-slate-100"
            >
              Upgrade to Pro
            </Link>
            <Link
              href="/signup"
              className="rounded-lg border border-white px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-primary"
            >
              Start Free
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
