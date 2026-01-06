import Link from "next/link";

export default function SignupPage() {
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
          <h1 className="text-2xl font-semibold text-text">Create your account</h1>
          <p className="mt-2 text-sm text-slate-500">
            Start summarizing smarter with DocuBrief AI.
          </p>

          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Full name</label>
              <input
                type="text"
                name="name"
                placeholder="Alex Johnson"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-text placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                autoComplete="name"
                required
              />
            </div>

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
                placeholder="Create a password"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-text placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                autoComplete="new-password"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Confirm password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Re-enter your password"
                className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-text placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                autoComplete="new-password"
                required
              />
            </div>

            <label className="flex items-start gap-3 text-sm text-slate-600">
              <input
                type="checkbox"
                name="terms"
                className="mt-1 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary/20"
                required
              />
              <span>
                I agree to the{" "}
                <Link href="/terms" className="text-primary hover:text-secondary font-medium">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-primary hover:text-secondary font-medium">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <button
              type="submit"
              className="w-full rounded-lg bg-primary px-4 py-3 text-white font-medium hover:bg-secondary transition-colors"
            >
              Create account
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:text-secondary font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
