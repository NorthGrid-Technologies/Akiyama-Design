export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="section-padding py-14 border-t border-border-dim">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Left */}
          <div className="flex items-center gap-4">
            <span
              className="text-sm text-ice/20"
              style={{ fontFamily: 'var(--font-noto-serif-jp)', fontWeight: 200 }}
            >
              秋山
            </span>
            <div>
              <div className="text-sm font-medium tracking-widest uppercase text-platinum">
                AKIYAMA STUDIO
              </div>
              <div className="text-xs text-platinum-dim/40 tracking-wide mt-0.5">
                Web Design &amp; Development · Los Santos
              </div>
            </div>
          </div>

          {/* Center — JP decorative */}
          <div className="hidden md:block text-center">
            <div
              className="text-xs tracking-widest text-ice/15"
              style={{ fontFamily: 'var(--font-noto-serif-jp)' }}
            >
              品質 · 精度 · 結果
            </div>
            <div className="text-[10px] tracking-widest text-platinum-dim/20 mt-1">
              QUALITY · PRECISION · RESULTS
            </div>
          </div>

          {/* Right */}
          <div className="text-right">
            <p className="text-xs text-platinum-dim/40 tracking-wide">
              © {year} Yuki Akiyama. All rights reserved.
            </p>
            <p className="text-xs text-platinum-dim/25 tracking-wide mt-1">
              Los Santos, San Andreas
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border-dim flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-platinum-dim/25 max-w-md leading-relaxed">
            I build sites that make your competition irrelevant.
          </p>
          <div className="flex items-center gap-6">
            {['Work', 'Services', 'Process', 'Contact'].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-[10px] tracking-widest uppercase text-platinum-dim/30 hover:text-ice/60 transition-colors duration-300"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
