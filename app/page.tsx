export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Classic Literature × Typing Mastery
        </div>
        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
          Learn Typing by Reading<br />
          <span className="text-[#58a6ff]">Great Literature</span>
        </h1>
        <p className="text-xl text-[#8b949e] mb-10 max-w-2xl mx-auto">
          Type through Pride &amp; Prejudice, Moby Dick, and more. Track your WPM, earn achievements, and actually finish classic novels — one keystroke at a time.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Typing for $9/mo
          </a>
          <a href="#faq" className="border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] px-8 py-4 rounded-lg text-lg transition-colors">
            Learn More
          </a>
        </div>
        <div className="grid grid-cols-3 gap-6 max-w-lg mx-auto">
          {[['50+', 'Classic Books'], ['WPM', 'Live Tracking'], ['XP', 'Achievements']].map(([val, label]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-4">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-sm text-[#8b949e]">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Typing Preview */}
      <section className="max-w-3xl mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
            <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
            <span className="ml-4 text-sm text-[#8b949e]">Pride and Prejudice — Chapter 1</span>
          </div>
          <p className="font-mono text-lg leading-relaxed mb-6">
            <span className="text-[#3fb950]">It is a truth universally acknowledged, </span>
            <span className="text-white bg-[#58a6ff] rounded px-0.5">t</span>
            <span className="text-[#8b949e]">hat a single man in possession of a good fortune, must be in want of a wife.</span>
          </p>
          <div className="flex gap-8 text-sm">
            <div><span className="text-[#58a6ff] font-bold">72</span> <span className="text-[#8b949e]">WPM</span></div>
            <div><span className="text-[#3fb950] font-bold">98%</span> <span className="text-[#8b949e]">Accuracy</span></div>
            <div><span className="text-[#f0883e] font-bold">340</span> <span className="text-[#8b949e]">XP Earned</span></div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-10">One plan. Full access to every book and feature.</p>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-wider mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$9<span className="text-2xl text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] mb-8">Cancel anytime</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Access to 50+ public domain classics',
              'Real-time WPM & accuracy tracking',
              'Achievements & XP system',
              'Chapter progress saved automatically',
              'Reading comprehension quizzes',
              'Leaderboards & personal bests'
            ].map(f => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#3fb950] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-4 rounded-lg text-lg transition-colors"
          >
            Get Started — $9/mo
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: 'Which books are available?',
              a: 'We include 50+ public domain classics: Jane Austen, Charles Dickens, Mark Twain, Herman Melville, and many more. New titles are added monthly.'
            },
            {
              q: 'How does the gamification work?',
              a: 'You earn XP for every chapter you complete, with bonuses for high accuracy and speed. Unlock achievements, climb leaderboards, and track your WPM improvement over time.'
            },
            {
              q: 'Can I cancel my subscription?',
              a: 'Yes, cancel anytime from your account dashboard. You keep access until the end of your billing period with no hidden fees.'
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} TypeLit. All rights reserved.
      </footer>
    </main>
  )
}
