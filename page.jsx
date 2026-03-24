export default function RateMyIdeaLandingPage() {
  const features = [
    {
      title: "Structured idea scoring",
      text: "Each submission is assessed across key dimensions such as clarity, market appeal, execution risk, and differentiation.",
    },
    {
      title: "Fast feedback",
      text: "Users can submit an idea and receive a concise evaluation designed to help them decide whether to refine, test, or drop it.",
    },
    {
      title: "Built for early-stage builders",
      text: "Designed for founders, indie makers, operators, and anyone evaluating a startup, app, SaaS, or product concept.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Submit your idea",
      text: "Users provide a short description of their idea, target audience, problem, and proposed solution.",
    },
    {
      step: "02",
      title: "Receive an evaluation",
      text: "The platform generates a structured assessment with scores, observations, and improvement areas.",
    },
    {
      step: "03",
      title: "Refine and test",
      text: "Users can use the feedback to strengthen positioning, improve clarity, and make better build decisions.",
    },
  ];

  const faqs = [
    {
      q: "What is Rate My Idea?",
      a: "Rate My Idea is a digital product that helps users evaluate business, startup, and product ideas through structured feedback and scoring.",
    },
    {
      q: "What do users pay for?",
      a: "Users pay for access to digital evaluations, idea scoring, and related feedback features offered through the platform.",
    },
    {
      q: "Is this a physical product?",
      a: "No. Rate My Idea is a digital service. No physical goods are shipped.",
    },
    {
      q: "How are refunds handled?",
      a: "Refund requests can be submitted by email. Approved refunds are processed back to the original payment method. Final refund terms will be stated in the platform terms and checkout flow.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-xl font-semibold tracking-tight">Rate My Idea</div>
            <div className="text-sm text-slate-500">Digital idea evaluation for founders and builders</div>
          </div>
          <a
            href="#contact"
            className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
          >
            Contact
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600">
              A simple, public landing page for product verification and early access
            </div>
            <h1 className="max-w-2xl text-5xl font-semibold tracking-tight sm:text-6xl">
              Validate ideas before you waste time building the wrong thing.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Rate My Idea is a digital platform that helps users assess early-stage ideas. The product provides structured scoring and feedback to help users understand whether an idea is promising, weak, unclear, or worth refining.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#how-it-works"
                className="rounded-2xl bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:opacity-90"
              >
                How it works
              </a>
              <a
                href="#pricing"
                className="rounded-2xl border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                Pricing and access
              </a>
            </div>
            <div className="mt-8 text-sm text-slate-500">
              Intended for business ideas, app concepts, SaaS products, side projects, and startup experiments.
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-medium text-slate-500">Example output</div>
              <div className="mt-4 text-lg font-semibold">Subscription app that helps founders test startup concepts</div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  ["Clarity", "8.2/10"],
                  ["Market appeal", "7.6/10"],
                  ["Execution risk", "6.4/10"],
                  ["Differentiation", "6.8/10"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-slate-200 p-4">
                    <div className="text-sm text-slate-500">{label}</div>
                    <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                <span className="font-medium text-slate-900">Summary:</span> Clear use case and good relevance for early-stage founders, but stronger positioning and a more defensible acquisition angle would improve the concept.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-6 lg:grid-cols-3">
            {features.map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="text-xl font-semibold tracking-tight">{item.title}</h2>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight">How it works</h2>
          <p className="mt-4 text-slate-600">
            This service is designed to provide digital evaluations of ideas through a simple online workflow.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((item) => (
            <div key={item.step} className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <div className="text-sm font-medium text-slate-500">{item.step}</div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Pricing and access</h2>
              <p className="mt-4 max-w-2xl leading-8 text-slate-600">
                Rate My Idea is a digital product. Users may pay for one-time evaluations, credit-based access, subscription features, or related premium functionality as the service evolves.
              </p>
              <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-sm font-medium text-slate-500">Current status</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight">Early access / pre-launch</div>
                <p className="mt-3 leading-7 text-slate-600">
                  Final public pricing may vary by plan. Payment processing is handled securely through Stripe.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-xl font-semibold tracking-tight">Refunds and cancellations</h3>
              <p className="mt-3 leading-7 text-slate-600">
                Because this is a digital service, refund eligibility may depend on the nature of the purchase and whether the service has already been delivered or used.
              </p>
              <p className="mt-4 leading-7 text-slate-600">
                Refund requests can be submitted by email to the contact address listed below. Subscription cancellations, if offered, will stop future billing from the next billing cycle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tight">Frequently asked questions</h2>
        </div>
        <div className="mt-10 space-y-4">
          {faqs.map((item) => (
            <div key={item.q} className="rounded-3xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-semibold tracking-tight">{item.q}</h3>
              <p className="mt-3 leading-7 text-slate-600">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-slate-200 bg-slate-900 text-white">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <h2 className="text-4xl font-semibold tracking-tight">Contact</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-300">
            For support, billing questions, refund requests, or general product inquiries, please use the contact details below.
          </p>
          <div className="mt-8 rounded-3xl border border-slate-700 bg-slate-800 p-6 text-left shadow-sm">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <div className="text-sm text-slate-400">Product name</div>
                <div className="mt-1 text-lg font-medium text-white">Rate My Idea</div>
              </div>
              <div>
                <div className="text-sm text-slate-400">Contact email</div>
                <div className="mt-1 text-lg font-medium text-white">hello@ratemyidea.app</div>
              </div>
              <div>
                <div className="text-sm text-slate-400">Business type</div>
                <div className="mt-1 text-lg font-medium text-white">Independent digital product</div>
              </div>
              <div>
                <div className="text-sm text-slate-400">Delivery type</div>
                <div className="mt-1 text-lg font-medium text-white">Digital service only</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="font-medium text-white">Rate My Idea</div>
            <div className="text-sm">A digital product for idea evaluation and early-stage validation.</div>
          </div>
          <div className="text-sm">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <span className="mx-2">•</span>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Privacy Policy */}
      <section id="privacy" className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Privacy Policy</h2>
        <p className="mt-4 text-slate-600 leading-8">
          Rate My Idea collects limited personal data necessary to operate the service. This may include email addresses, payment-related metadata handled by Stripe, and user-submitted content (ideas).
        </p>
        <p className="mt-4 text-slate-600 leading-8">
          Payments are processed securely via Stripe. We do not store or have access to full payment card details.
        </p>
        <p className="mt-4 text-slate-600 leading-8">
          Data is used solely to deliver the service, improve product functionality, and communicate with users when necessary.
        </p>
        <p className="mt-4 text-slate-600 leading-8">
          Users may request deletion of their data by contacting us at the email listed in the contact section.
        </p>
      </section>

      {/* Terms of Service */}
      <section id="terms" className="border-t border-slate-200 mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-3xl font-semibold tracking-tight">Terms of Service</h2>
        <p className="mt-4 text-slate-600 leading-8">
          Rate My Idea is a digital service that provides idea evaluation and feedback. By using the service, you agree to these terms.
        </p>
        <p className="mt-4 text-slate-600 leading-8">
          The service is provided \"as is\" without guarantees of business success or outcomes. All feedback is informational and should not be considered professional or financial advice.
        </p>
        <p className="mt-4 text-slate-600 leading-8">
          Payments are final unless otherwise stated. Refunds may be granted at our discretion, particularly in cases of technical errors or non-delivery.
        </p>
        <p className="mt-4 text-slate-600 leading-8">
          We reserve the right to modify or discontinue the service at any time.
        </p>
      </section>

    </div>
  );
}
