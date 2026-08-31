export default function Home() {
  return (
    <main className="min-h-screen bg-[#0B1020] text-white">
      {/* Hero Section */}
      <section className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 text-center">
        <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1 text-sm text-indigo-300">
          AI Customer Support SaaS
        </span>

        <h1 className="mt-6 text-5xl font-bold leading-tight md:text-7xl">
          SupportFlow <span className="text-indigo-400">AI</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-gray-300 md:text-xl">
          AI Customer Support That Works 24/7. Add an embeddable AI chatbot to
          any website in minutes and help your customers instantly.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold transition hover:bg-indigo-500">
            Get Started
          </button>

          <button className="rounded-xl border border-gray-600 px-6 py-3 font-semibold transition hover:border-indigo-400 hover:text-indigo-300">
            Live Demo
          </button>
        </div>

        {/* Dashboard Preview */}
        <div className="mt-16 w-full max-w-5xl rounded-3xl border border-gray-700 bg-white/5 p-4 backdrop-blur">
          <div className="rounded-2xl bg-gradient-to-br from-indigo-600/20 to-purple-600/20 p-10">
            <h3 className="text-2xl font-semibold">AI Chat Dashboard</h3>
            <p className="mt-2 text-gray-300">
              Manage conversations, train your chatbot, and track customer
              support analytics from one place.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-white/10 p-4">
                <h4 className="text-3xl font-bold">1.2K</h4>
                <p className="text-sm text-gray-300">Conversations</p>
              </div>

              <div className="rounded-xl bg-white/10 p-4">
                <h4 className="text-3xl font-bold">98%</h4>
                <p className="text-sm text-gray-300">Resolution Rate</p>
              </div>

              <div className="rounded-xl bg-white/10 p-4">
                <h4 className="text-3xl font-bold">24/7</h4>
                <p className="text-sm text-gray-300">AI Availability</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}