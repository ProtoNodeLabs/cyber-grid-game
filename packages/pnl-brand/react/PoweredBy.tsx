// PNL brand v1.5.2. Powered by Proto Node Labs attribution. Generated, do not edit.
// Load @pnl/brand/core.css, @pnl/brand/apps/<app>.css and @pnl/brand/powered-by.css once
// in the root layout. Serve logo/pnl-logo.png at /brand/pnl-logo.png or pass logoSrc.

export const PNL_URL = 'https://protonodelabs.com';
const LABEL = 'Powered by Proto Node Labs, opens protonodelabs.com in a new tab';

export type PoweredByProps = {
  /** 'band' is the footer band, 'chip' the compact header or sidebar chip. */
  variant?: 'band' | 'chip';
  /** 'auto' follows the page theme. Use 'dark' on the navy header band. */
  tone?: 'auto' | 'light' | 'dark';
  /** Band only. */
  align?: 'center' | 'end';
  /** Band only: render the page fade right before the band, so the page melts into it. */
  fade?: boolean;
  /** Chip only: show the logo alone under 480px. */
  collapse?: boolean;
  logoSrc?: string;
  className?: string;
};

export type PageFadeProps = {
  /** 'auto' follows the page theme. Match the band's tone. */
  tone?: 'auto' | 'light' | 'dark';
  /** Lay the fade over the end of the content above instead of adding height. */
  over?: boolean;
  className?: string;
};

/** The page fade on its own, for layouts where the band is rendered elsewhere. */
export function PageFade({ tone = 'auto', over = false, className }: PageFadeProps) {
  const cls = ['pnl-fade', over ? 'pnl-fade--over' : '', className ?? ''].filter(Boolean).join(' ');
  return <div className={cls} data-theme={tone === 'auto' ? undefined : tone} aria-hidden="true" />;
}

export function PoweredBy({
  variant = 'band',
  tone = 'auto',
  align = 'center',
  fade = false,
  collapse = false,
  logoSrc = '/brand/pnl-logo.png',
  className,
}: PoweredByProps) {
  const theme = tone === 'auto' ? undefined : tone;
  if (variant === 'chip') {
    const cls = ['pnl-by', collapse ? 'pnl-by--collapse' : '', className ?? ''].filter(Boolean).join(' ');
    return (
      <a className={cls} data-theme={theme} href={PNL_URL} target="_blank" rel="noopener" aria-label={LABEL}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pnl-by__logo" src={logoSrc} alt="" width={22} height={22} />
        <span className="pnl-by__text">
          <span className="pnl-by__by">by</span>
          <span className="pnl-by__name">Proto Node Labs</span>
        </span>
      </a>
    );
  }
  const cls = ['pnl-powered', align === 'end' ? 'pnl-powered--end' : '', className ?? ''].filter(Boolean).join(' ');
  return (
    <>
      {fade ? <PageFade tone={tone} /> : null}
      <div className={cls} data-theme={theme}>
        <a className="pnl-powered__link" href={PNL_URL} target="_blank" rel="noopener" aria-label={LABEL}>
          <span className="pnl-powered__by">Powered by</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pnl-powered__logo" src={logoSrc} alt="" width={30} height={30} />
          <span className="pnl-powered__name">Proto Node Labs</span>
        </a>
      </div>
    </>
  );
}

export default PoweredBy;
