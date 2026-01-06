import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-primary text-white flex items-center justify-center font-semibold text-xl">
            DB
          </div>
          <div className="text-2xl font-semibold text-secondary">DocuBrief AI</div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.08)] p-8">
          <h1 className="text-2xl font-semibold text-text">Welcome back</h1>
          <p className="mt-2 text-sm text-slate-500">
            Sign in to continue summarizing smarter.
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                name="email"
                placeholder="you@company.com"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-text placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                name="password"
                placeholder="••••••••"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-text placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                autoComplete="current-password"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <Link href="/forgot-password" className="text-primary hover:text-secondary">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-4 py-3 text-white font-medium hover:bg-secondary transition-colors"
            >
              Sign in
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            New here?{" "}
            <Link href="/signup" className="text-primary hover:text-secondary font-medium">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
