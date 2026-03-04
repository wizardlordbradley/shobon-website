export default function Hero() {
  return (
    <section id="top" className="py-16 text-center space-y-10">
      {/* Giant Shobon emoticon */}
      <p
        className="text-bbs-shobon glow-shobon animate-float leading-none select-none"
        style={{ fontSize: "clamp(3rem, 12vw, 8rem)" }}
        aria-label="Shobon emoticon: sad cat face"
      >
        (´・ω・`)
      </p>

      {/* Title block */}
      <div className="space-y-3">
        <div className="text-bbs-dim text-xs tracking-widest">
          ══════════════════════════════════════
        </div>

        <h1 className="font-display text-6xl md:text-8xl tracking-[0.5em] glow-accent text-bbs-accent">
          SHOBON
        </h1>

        <div className="text-bbs-dim text-xs tracking-widest">
          ══════════════════════════════════════
        </div>

        <p className="text-bbs-text text-lg mt-2">
          しょぼーん &mdash; 静かな悲しみの心
        </p>
        <p className="text-bbs-dim text-xs tracking-wide">
          the spirit of quiet sadness • born on 2ch • early 2000s
        </p>
      </div>

      {/* Scroll prompt */}
      <div className="text-bbs-dim text-xs animate-bounce pt-4">
        ▼ scroll ▼
      </div>
    </section>
  );
}
