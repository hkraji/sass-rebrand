export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[var(--color-border)]">
        <div className="container flex items-center justify-between h-16">
          <a href="/" className="text-lg font-semibold tracking-tight">
            SaaS Holdings
          </a>
          <div className="hidden md:flex items-center gap-8">
            <a href="#portfolio" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
              Portfolio
            </a>
            <a href="#approach" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
              Approach
            </a>
            <a href="#criteria" className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors">
              Criteria
            </a>
            <a href="#contact" className="text-sm text-[var(--color-text-primary)] border-b border-[var(--color-text-primary)] hover:border-transparent transition-colors">
              Contact
            </a>
          </div>
        </div>
      </nav>

      {/* Hero — Deliberately minimal. Confidence in whitespace. */}
      <section className="min-h-[85vh] flex items-center pt-16">
        <div className="container">
          <div className="max-w-[900px]">
            <h1 className="text-display mb-8">
              We acquire software companies.
            </h1>
            <div className="flex flex-wrap gap-x-8 gap-y-2 text-[var(--color-text-secondary)] text-lg mb-12">
              <span>Bootstrapped SaaS</span>
              <span className="hidden sm:inline text-[var(--color-border)]">·</span>
              <span>$1M–10M ARR</span>
              <span className="hidden sm:inline text-[var(--color-border)]">·</span>
              <span>Founder-led</span>
            </div>
            <a href="#contact" className="inline-block text-lg border-b border-[var(--color-text-primary)] pb-1 hover:border-transparent transition-colors">
              Start a conversation
            </a>
          </div>
        </div>
      </section>

      {/* Thesis — Why we exist */}
      <section className="section-lg border-t border-[var(--color-border)]">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <span className="text-mono text-[var(--color-text-tertiary)] uppercase">Our Approach</span>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-h1 mb-8">Built to last.</h2>
              <div className="space-y-6 text-[var(--color-text-secondary)] max-w-[600px]">
                <p>
                  We don&apos;t flip companies. We don&apos;t impose arbitrary timelines.
                  We acquire software businesses and operate them indefinitely.
                </p>
                <p>
                  Our holding period is forever. This changes everything about how
                  we think, invest, and operate.
                </p>
                <p>
                  No pressure to exit means decisions optimized for decades, not quarters.
                  Teams stay. Products improve. Customers benefit.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics — Data-rich but visually quiet */}
      <section id="portfolio" className="section-lg bg-[var(--color-surface)]">
        <div className="container">
          <div className="mb-16">
            <span className="text-mono text-[var(--color-text-tertiary)] uppercase">The Portfolio</span>
          </div>

          {/* Primary metrics grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-20">
            <div>
              <div className="text-5xl md:text-6xl font-semibold tracking-tight mb-2">12</div>
              <div className="text-sm text-[var(--color-text-secondary)]">Companies acquired</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-semibold tracking-tight mb-2">8</div>
              <div className="text-sm text-[var(--color-text-secondary)]">Time zones covered</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-semibold tracking-tight mb-2">280+</div>
              <div className="text-sm text-[var(--color-text-secondary)]">Team members</div>
            </div>
            <div>
              <div className="text-5xl md:text-6xl font-semibold tracking-tight mb-2">0</div>
              <div className="text-sm text-[var(--color-text-secondary)]">Companies sold</div>
            </div>
          </div>

          {/* Portfolio breakdown table */}
          <div className="border-t border-[var(--color-border)]">
            <div className="grid md:grid-cols-12 py-6 text-sm text-[var(--color-text-tertiary)] border-b border-[var(--color-border)]">
              <div className="md:col-span-4">Company</div>
              <div className="md:col-span-3 hidden md:block">Category</div>
              <div className="md:col-span-2 hidden md:block">Founded</div>
              <div className="md:col-span-3 hidden md:block">Acquired</div>
            </div>

            {[
              { name: 'Usersnap', category: 'Feedback & QA', founded: '2013', acquired: '2022' },
              { name: 'DashThis', category: 'Marketing Analytics', founded: '2011', acquired: '2021' },
              { name: 'AddSearch', category: 'Site Search', founded: '2014', acquired: '2023' },
              { name: 'Ayrshare', category: 'Social Media API', founded: '2020', acquired: '2024' },
              { name: 'Missinglettr', category: 'Social Automation', founded: '2017', acquired: '2023' },
              { name: 'Uploadcare', category: 'File Infrastructure', founded: '2011', acquired: '2022' },
            ].map((company) => (
              <div key={company.name} className="grid md:grid-cols-12 py-6 border-b border-[var(--color-border)] items-center">
                <div className="md:col-span-4 font-medium">{company.name}</div>
                <div className="md:col-span-3 text-[var(--color-text-secondary)] text-sm">{company.category}</div>
                <div className="md:col-span-2 text-mono text-[var(--color-text-tertiary)]">{company.founded}</div>
                <div className="md:col-span-3 text-mono text-[var(--color-text-tertiary)]">{company.acquired}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-sm text-[var(--color-text-tertiary)]">
            + 6 additional companies across developer tools, productivity, and infrastructure
          </div>
        </div>
      </section>

      {/* Process Timeline — Visual asset */}
      <section id="approach" className="section-lg">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-20">
            <div className="md:col-span-4">
              <span className="text-mono text-[var(--color-text-tertiary)] uppercase">How It Works</span>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-h1 mb-4">Clarity, not complexity.</h2>
              <p className="text-[var(--color-text-secondary)] max-w-[500px]">
                A transparent process from first conversation to close. No games. No surprises.
              </p>
            </div>
          </div>

          {/* Timeline visual */}
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-0 right-0 h-px bg-[var(--color-border)]" />

            <div className="grid md:grid-cols-4 gap-8 md:gap-4">
              {[
                { week: 'Week 1', title: 'Initial Conversation', desc: 'Confidential discussion. We listen. You decide if there\'s fit.' },
                { week: 'Week 2', title: 'Indicative Offer', desc: 'If aligned, we provide a clear LOI with terms and structure.' },
                { week: 'Week 3–6', title: 'Due Diligence', desc: 'Focused review. We respect your time. No endless requests.' },
                { week: 'Week 6–8', title: 'Close', desc: 'Final agreements and transition. You choose your continued involvement.' },
              ].map((step, i) => (
                <div key={i} className="relative">
                  <div className="w-4 h-4 rounded-full bg-[var(--color-text-primary)] mb-6 relative z-10" />
                  <div className="text-mono text-sm text-[var(--color-text-tertiary)] mb-3">{step.week}</div>
                  <div className="font-semibold mb-2">{step.title}</div>
                  <div className="text-sm text-[var(--color-text-secondary)]">{step.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Criteria — What we look for */}
      <section id="criteria" className="section-lg bg-[var(--color-surface)]">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-16">
            <div className="md:col-span-4">
              <span className="text-mono text-[var(--color-text-tertiary)] uppercase">Acquisition Criteria</span>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-h1 mb-4">What we look for.</h2>
              <p className="text-[var(--color-text-secondary)] max-w-[500px]">
                We seek established software businesses with proven fundamentals.
                Not growth-stage bets—mature companies ready for permanent ownership.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-[var(--color-border)]">
            {[
              { label: 'Revenue', value: '$1M – $10M ARR', note: 'Annual recurring revenue' },
              { label: 'History', value: '5+ years', note: 'Operating track record' },
              { label: 'Model', value: 'Subscription', note: 'Recurring revenue base' },
              { label: 'Growth', value: 'Product-led', note: 'Organic acquisition preferred' },
              { label: 'Retention', value: 'Proven', note: 'Net revenue retention >90%' },
              { label: 'Funding', value: 'Bootstrapped', note: 'Or minimal outside capital' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 md:p-12">
                <div className="text-sm text-[var(--color-text-tertiary)] mb-2">{item.label}</div>
                <div className="text-2xl font-semibold mb-1">{item.value}</div>
                <div className="text-sm text-[var(--color-text-secondary)]">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder testimonials */}
      <section className="section-lg">
        <div className="container">
          <div className="mb-16">
            <span className="text-mono text-[var(--color-text-tertiary)] uppercase">From Founders</span>
          </div>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <div className="border-l-2 border-[var(--color-text-primary)] pl-8">
              <blockquote className="text-xl md:text-2xl leading-relaxed mb-8">
                &ldquo;The process was genuinely collaborative. We felt valued—not just as a transaction,
                but as partners in something longer-term.&rdquo;
              </blockquote>
              <div>
                <div className="font-medium">Josef Trauner</div>
                <div className="text-sm text-[var(--color-text-secondary)]">Founder, Usersnap</div>
              </div>
            </div>

            <div className="border-l-2 border-[var(--color-text-primary)] pl-8">
              <blockquote className="text-xl md:text-2xl leading-relaxed mb-8">
                &ldquo;What stood out was their operational depth. They understood our product, our market,
                and where we could grow. That&apos;s rare.&rdquo;
              </blockquote>
              <div>
                <div className="font-medium">Helena Rebane</div>
                <div className="text-sm text-[var(--color-text-secondary)]">CEO, AddSearch</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating model visual */}
      <section className="section-lg bg-[var(--color-surface)]">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-8 md:gap-16 mb-16">
            <div className="md:col-span-4">
              <span className="text-mono text-[var(--color-text-tertiary)] uppercase">Operating Model</span>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-h1 mb-4">Autonomy with support.</h2>
              <p className="text-[var(--color-text-secondary)] max-w-[500px]">
                Each company operates independently. We provide resources—not mandates.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Leadership',
                items: ['Existing teams stay', 'Founder roles flexible', 'Hire from group network']
              },
              {
                title: 'Operations',
                items: ['Shared finance & legal', 'Technical infrastructure', 'Cross-company learning']
              },
              {
                title: 'Strategy',
                items: ['No arbitrary targets', 'Long-term investment', 'Product-first thinking']
              },
            ].map((block, i) => (
              <div key={i} className="bg-white p-8 border border-[var(--color-border)]">
                <div className="font-semibold text-lg mb-6">{block.title}</div>
                <ul className="space-y-3">
                  {block.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-[var(--color-text-secondary)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-text-primary)] mt-2.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact — Clear CTA */}
      <section id="contact" className="section-lg">
        <div className="container">
          <div className="max-w-[600px] mx-auto text-center">
            <h2 className="text-h1 mb-6">Start a conversation.</h2>
            <p className="text-[var(--color-text-secondary)] mb-12">
              Confidential. No obligation. Just a conversation about whether
              there&apos;s alignment between what you&apos;ve built and what we do.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:founders@saasholdings.com"
                className="block w-full py-4 px-6 bg-[var(--color-text-primary)] text-white text-center font-medium hover:bg-[#1a1a1a] transition-colors"
              >
                founders@saasholdings.com
              </a>
              <div className="text-sm text-[var(--color-text-tertiary)]">
                Or schedule directly at <a href="#" className="text-[var(--color-text-primary)] border-b border-[var(--color-text-primary)] hover:border-transparent">cal.com/saasholdings</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer — Minimal, informational */}
      <footer className="py-12 border-t border-[var(--color-border)]">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-4">
              <div className="font-semibold mb-4">SaaS Holdings</div>
              <div className="text-sm text-[var(--color-text-secondary)]">
                Permanent capital for enduring software.
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-sm text-[var(--color-text-tertiary)] mb-4">Company</div>
              <div className="space-y-2 text-sm">
                <a href="#portfolio" className="block text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Portfolio</a>
                <a href="#approach" className="block text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Approach</a>
                <a href="#criteria" className="block text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Criteria</a>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="text-sm text-[var(--color-text-tertiary)] mb-4">Resources</div>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Blog</a>
                <a href="#" className="block text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Podcast</a>
                <a href="#" className="block text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">Careers</a>
              </div>
            </div>

            <div className="md:col-span-4">
              <div className="text-sm text-[var(--color-text-tertiary)] mb-4">Offices</div>
              <div className="grid grid-cols-3 gap-4 text-sm text-[var(--color-text-secondary)]">
                <div>
                  <div className="font-medium text-[var(--color-text-primary)]">US</div>
                  <div>San Francisco</div>
                </div>
                <div>
                  <div className="font-medium text-[var(--color-text-primary)]">DE</div>
                  <div>Berlin</div>
                </div>
                <div>
                  <div className="font-medium text-[var(--color-text-primary)]">FR</div>
                  <div>Paris</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="text-sm text-[var(--color-text-tertiary)]">
              &copy; 2024 SaaS Holdings. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-[var(--color-text-secondary)]">
              <a href="#" className="hover:text-[var(--color-text-primary)]">Privacy</a>
              <a href="#" className="hover:text-[var(--color-text-primary)]">Terms</a>
              <a href="#" className="hover:text-[var(--color-text-primary)]">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
