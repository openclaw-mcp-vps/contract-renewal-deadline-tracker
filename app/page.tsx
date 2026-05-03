export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Legal &amp; Compliance
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Never miss contract renewal deadlines again
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Upload contracts, set renewal dates, and get escalating email alerts at 30, 14, 7, and 1 day before auto-renewal. Built for small business owners and legal teams.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Tracking — $12/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">Cancel anytime. No contracts required.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">📋</div>
            <h3 className="font-semibold text-white mb-1">Upload Contracts</h3>
            <p className="text-sm text-[#8b949e]">Store all your contracts in one place with renewal dates and key terms.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">⏰</div>
            <h3 className="font-semibold text-white mb-1">Escalating Alerts</h3>
            <p className="text-sm text-[#8b949e]">Automated emails at 30, 14, 7, and 1 day before each renewal deadline.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-2xl mb-2">🔒</div>
            <h3 className="font-semibold text-white mb-1">Never Auto-Renew</h3>
            <p className="text-sm text-[#8b949e]">Take back control and decide which contracts to renew or cancel on your terms.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-4">
            <span className="text-5xl font-bold text-white">$12</span>
            <span className="text-[#8b949e] mb-2">/month</span>
          </div>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited contracts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Escalating email alerts (30/14/7/1 days)</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Contract file storage</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Dashboard &amp; renewal calendar</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Cancel anytime</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How do the email alerts work?</h3>
            <p className="text-sm text-[#8b949e]">Once you add a contract and set its renewal date, our system automatically sends you email reminders at 30, 14, 7, and 1 day before the deadline — giving you plenty of time to act.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What types of contracts can I track?</h3>
            <p className="text-sm text-[#8b949e]">Any contract with a renewal date — software subscriptions, vendor agreements, leases, service contracts, NDAs, and more. If it renews, we track it.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes, absolutely. Cancel anytime from your account settings with no penalties or hidden fees. Your data remains accessible until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-8 text-center text-sm text-[#6e7681]">
        <p>&copy; {new Date().getFullYear()} Contract Renewal Tracker. All rights reserved.</p>
      </footer>
    </main>
  );
}
