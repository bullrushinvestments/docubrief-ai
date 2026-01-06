import Image from "next/image";
import Link from "next/link";

// Header Component
function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="DocuBrief AI" width={40} height={40} />
            <span className="text-xl font-bold text-text">DocuBrief AI</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-text hover:text-primary transition-colors">Features</Link>
            <Link href="#pricing" className="text-text hover:text-primary transition-colors">Pricing</Link>
            <Link href="#how-it-works" className="text-text hover:text-primary transition-colors">How It Works</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-text hover:text-primary transition-colors">Log In</Link>
            <Link href="/signup" className="bg-primary hover:bg-secondary text-white px-4 py-2 rounded-lg transition-colors">
              Get Started Free
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

// Hero Section
function Hero() {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-background via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text leading-tight">
              Transform lengthy documents into{" "}
              <span className="text-primary">actionable insights</span> in seconds
            </h1>
            <p className="mt-6 text-lg text-gray-600 max-w-xl">
              Upload any document and get clear, concise summaries powered by advanced AI.
              Save hours of reading time while capturing every key point.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href="/signup" className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors text-center">
                Start Summarizing Free
              </Link>
              <Link href="#how-it-works" className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors text-center">
                See How It Works
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">No credit card required. 5 free documents per month.</p>
          </div>
          <div className="relative">
            <Image
              src="/hero.png"
              alt="DocuBrief AI in action"
              width={600}
              height={400}
              className="rounded-2xl shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Features Section
function Features() {
  const features = [
    {
      icon: "📄",
      title: "Multi-Format Support",
      description: "Upload PDF, DOCX, TXT files up to 50MB. We handle the conversion automatically."
    },
    {
      icon: "⚡",
      title: "Lightning Fast",
      description: "Get comprehensive summaries in seconds, not minutes. Process documents 10x faster."
    },
    {
      icon: "🎯",
      title: "Key Points Extraction",
      description: "Automatically identify and highlight the most important information in any document."
    },
    {
      icon: "📊",
      title: "Multiple Summary Lengths",
      description: "Choose brief, standard, or detailed summaries based on your needs."
    },
    {
      icon: "🔗",
      title: "Citation Mapping",
      description: "Every summary point links back to the original source for easy verification."
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text">
            Powerful features for smarter reading
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to transform documents into actionable knowledge
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-6 bg-background rounded-xl hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-text mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorks() {
  const steps = [
    { number: "1", title: "Upload", description: "Drag and drop your document or paste text directly" },
    { number: "2", title: "Process", description: "Our AI analyzes and extracts key information" },
    { number: "3", title: "Review", description: "Get your summary with citations and export options" }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text">
            How DocuBrief AI Works
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Three simple steps to transform any document
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing Section
function Pricing() {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      features: [
        "5 documents per month",
        "10 pages per document",
        "Basic summaries",
        "PDF export"
      ],
      cta: "Get Started",
      ctaLink: "/signup",
      popular: false
    },
    {
      name: "Pro",
      price: "$29",
      period: "/month",
      features: [
        "Unlimited documents",
        "Unlimited pages",
        "Advanced AI summaries",
        "PDF, DOCX, TXT export",
        "Priority processing",
        "Citation mapping",
        "API access"
      ],
      cta: "Start Pro Trial",
      ctaLink: "https://buy.stripe.com/8x214p4FO9Agg6a4dl7Vm0t",
      popular: true
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-text">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Start free, upgrade when you need more
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`p-8 rounded-2xl ${plan.popular ? 'bg-primary text-white ring-4 ring-primary/20' : 'bg-background'}`}
            >
              {plan.popular && (
                <span className="inline-block bg-accent text-white text-sm px-3 py-1 rounded-full mb-4">
                  Most Popular
                </span>
              )}
              <h3 className={`text-2xl font-bold ${plan.popular ? 'text-white' : 'text-text'}`}>
                {plan.name}
              </h3>
              <div className="mt-4">
                <span className={`text-4xl font-bold ${plan.popular ? 'text-white' : 'text-text'}`}>
                  {plan.price}
                </span>
                <span className={plan.popular ? 'text-white/80' : 'text-gray-600'}>
                  {plan.period}
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <svg className={`w-5 h-5 ${plan.popular ? 'text-accent' : 'text-accent'}`} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span className={plan.popular ? 'text-white/90' : 'text-gray-600'}>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={plan.ctaLink}
                className={`mt-8 block text-center py-3 px-6 rounded-lg font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-white text-primary hover:bg-gray-100'
                    : 'bg-primary text-white hover:bg-secondary'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTA() {
  return (
    <section className="py-20 bg-primary">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          Ready to save hours of reading time?
        </h2>
        <p className="mt-4 text-lg text-white/80">
          Join thousands of professionals who trust DocuBrief AI to transform their documents.
        </p>
        <Link
          href="/signup"
          className="mt-8 inline-block bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
        >
          Get Started Free Today
        </Link>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 bg-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image src="/logo.png" alt="DocuBrief AI" width={32} height={32} />
              <span className="text-lg font-bold text-white">DocuBrief AI</span>
            </div>
            <p className="text-gray-400">
              Transform lengthy documents into actionable insights in seconds.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><Link href="#features" className="text-gray-400 hover:text-white transition-colors">Features</Link></li>
              <li><Link href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/api" className="text-gray-400 hover:text-white transition-colors">API</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">About</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><Link href="/privacy" className="text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-400 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} DocuBrief AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
