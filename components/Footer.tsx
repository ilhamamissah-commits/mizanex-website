export default function Footer() {
  return (
    <footer id="contact" className="relative w-full border-t border-rail/60 bg-graphite/40">
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay bg-grid opacity-[0.25]" />
      <div className="relative mx-auto max-w-[1400px] px-6 py-20 sm:px-10 lg:px-16">
        <p className="font-mono text-xs tracking-[0.3em] text-signal-blue">
          REQUEST ACCESS
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight text-paper sm:text-4xl">
          Bring your material streams onto the ledger.
        </h2>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="mailto:access@mizanex.com"
            className="rounded-md bg-signal-blue px-6 py-3 font-mono text-xs font-medium tracking-[0.15em] text-void transition-transform hover:scale-[1.02]"
          >
            CONTACT THE TEAM
          </a>
          <a
            href="#top"
            className="rounded-md border border-rail px-6 py-3 font-mono text-xs tracking-[0.15em] text-mist transition-colors hover:border-signal-blue/50 hover:text-paper"
          >
            BACK TO TOP
          </a>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-rail/60 pt-8 text-xs text-mist-dim sm:flex-row sm:items-center">
          <span className="font-mono tracking-[0.15em]">
            MIZANEX — A NURIZAN INFRASTRUCTURE PLATFORM
          </span>
          <span className="font-mono tracking-[0.15em]">
            © {new Date().getFullYear()} ALL SYSTEMS OPERATIONAL
          </span>
        </div>
      </div>
    </footer>
  );
}
