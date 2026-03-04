export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pt-4 pb-12 text-center">
      <div className="text-bbs-dim text-xs space-y-1">
        <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>

        <div className="py-4 space-y-2">
          <p className="text-bbs-text text-sm">掲示板管理 / BOARD MANAGEMENT</p>
          <p>
            板名：<span className="text-bbs-accent">しょぼーん板</span>
          </p>
          <p>
            設立：<span className="text-bbs-accent">2003年頃</span>
          </p>
          <p>
            モットー：<span className="text-bbs-shobon">(´・ω・`)</span>
          </p>
        </div>

        <p>━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</p>

        <div className="py-3 space-y-1">
          <p>
            <a
              href="#top"
              className="text-bbs-accent hover:text-bbs-accent-bright transition-colors"
            >
              [ ↑ Top ]
            </a>
          </p>
          <p className="text-bbs-dim/50">
            Built with Next.js &amp; Tailwind CSS &mdash; Hosted on Vercel
          </p>
          <p className="text-bbs-dim/40">
            <span className="text-bbs-shobon">(´・ω・`)</span> 2003&ndash;
            {year}
          </p>
        </div>
      </div>
    </footer>
  );
}
