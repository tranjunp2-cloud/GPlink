import { forwardRef } from 'react';
import { ExternalLink, LoaderCircle } from 'lucide-react';

/**
 * GPLink Button · v1.1
 *
 * primary   — Action Orange. The one commerce action per view: Add to cart, View details, Checkout.
 * secondary — White, Slate 200 outline, navy label.
 * doctor    — Clinical Blue + external-link icon. Hands off to a FEV3R teleconsult in a new tab.
 * danger    — Rose 800 fill, white label (8.31:1). Only to confirm something that cannot be undone:
 *             Cancel order, Remove address. Never the first button a patient sees on a page.
 * link      — Clinical Blue text, no box. Row actions such as View, Buy again, Directions.
 *
 * iconOnly  — square button (36 / 44 / 52px) for close, quantity and carousel arrows.
 *             `aria-label` is required: the icon is hidden from screen readers.
 * loading   — keeps the button's width and colour, shows a spinner, ignores taps and sets aria-busy
 *             (not aria-disabled, which would grey it out).
 *             Use for Place order, Pay and Send code; pass `loadingLabel` in the patient's language.
 *
 * Bilingual: min-height, never a fixed height, so long BM labels
 * ("Tambah ke troli", "Berunding dengan doktor") wrap instead of clipping.
 *
 * Contrast: white on #FA541C is 3.31:1 — WCAG AA for large text / UI shapes only.
 * `strict` switches the primary fill to #C2410C (5.18:1). Flip its default once the brand decides.
 *
 * @typedef {object} ButtonProps
 * @property {'primary'|'secondary'|'doctor'|'danger'|'link'} [variant='primary']
 * @property {'sm'|'md'|'lg'} [size='md']        min-height 36 / 44 / 52px
 * @property {boolean} [strict=false]            AA-strict orange fill (primary only)
 * @property {string} [href]                     renders an <a>; the doctor variant opens a new tab
 * @property {import('react').ReactNode} [icon]  leading icon, e.g. <Plus className="size-4" />; the only content when iconOnly
 * @property {boolean} [iconOnly=false]          square button; requires aria-label
 * @property {boolean} [loading=false]           spinner, aria-busy, no clicks
 * @property {string} [loadingLabel='Please wait']  screen-reader text while loading — "Sila tunggu" in BM
 * @property {boolean} [fullWidth=false]
 * @property {boolean} [disabled=false]
 * @property {string} [newTabLabel='(opens in a new tab)']  screen-reader hint on doctor links — pass the BM string for ms
 */

const BASE =
  'relative inline-flex items-center justify-center gap-2 rounded-md text-center font-bold leading-tight ' +
  'transition-[background-color,border-color,color,box-shadow] duration-fast ease-standard ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-line-focus focus-visible:ring-offset-2 ' +
  'disabled:cursor-not-allowed aria-disabled:pointer-events-none';

const VARIANT = {
  primary: 'bg-action text-ink-inverse shadow-cta hover:bg-action-hover active:bg-action-active active:shadow-none',
  primaryStrict: 'bg-action-strong text-ink-inverse shadow-cta hover:bg-action-800 active:bg-action-900 active:shadow-none',
  secondary: 'border border-line bg-surface text-navy hover:border-line-strong hover:bg-canvas active:bg-surface-sunken',
  doctor: 'bg-clinical text-ink-inverse shadow-xs hover:bg-clinical-hover active:bg-clinical-active',
  danger: 'bg-action-danger text-ink-inverse hover:bg-action-danger-hover active:bg-action-danger-hover',
  link: 'text-ink-link underline-offset-4 hover:text-clinical-hover hover:underline active:text-clinical-active',
};

const DISABLED = {
  filled:
    'disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none ' +
    'aria-disabled:bg-slate-200 aria-disabled:text-slate-500 aria-disabled:shadow-none',
  outline: 'disabled:bg-surface disabled:text-ink-muted aria-disabled:text-ink-muted',
  text: 'disabled:text-ink-muted disabled:no-underline aria-disabled:text-ink-muted',
};

const SIZE = {
  sm: 'min-h-9 px-3.5 py-2 text-body-sm',
  md: 'min-h-11 px-5 py-2.5 text-body-lg',
  lg: 'min-h-[52px] px-6 py-3 text-body-lg',
};

// a text link still gets a 44px touch target, without a box around it
const LINK_SIZE = { sm: 'min-h-9 px-1 text-body-sm', md: 'min-h-11 px-1 text-body-lg', lg: 'min-h-[52px] px-1 text-body-lg' };

const ICON_ONLY = { sm: 'size-9 p-0', md: 'size-11 p-0', lg: 'size-[52px] p-0' };

export const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    strict = false,
    href,
    icon,
    iconOnly = false,
    loading = false,
    loadingLabel = 'Please wait',
    fullWidth = false,
    disabled = false,
    newTabLabel = '(opens in a new tab)',
    className = '',
    children,
    ...rest
  },
  ref,
) {
  if (process.env.NODE_ENV !== 'production' && iconOnly && !rest['aria-label']) {
    console.warn('GPLink Button: iconOnly buttons need an aria-label.');
  }
  const isDoctor = variant === 'doctor';
  const look = variant === 'primary' && strict ? 'primaryStrict' : variant;
  const inactive = disabled || loading;
  const classes = [
    BASE,
    VARIANT[look],
    variant === 'secondary' ? DISABLED.outline : variant === 'link' ? DISABLED.text : DISABLED.filled,
    iconOnly ? ICON_ONLY[size] : variant === 'link' ? LINK_SIZE[size] : SIZE[size],
    loading && 'cursor-progress',
    fullWidth && 'w-full',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const inner = iconOnly ? (
    <span aria-hidden="true" className="inline-flex">{icon}</span>
  ) : (
    <>
      {icon ? <span aria-hidden="true" className="inline-flex shrink-0">{icon}</span> : null}
      <span className="min-w-0 text-balance">{children}</span>
      {isDoctor ? <ExternalLink aria-hidden="true" className="size-4 shrink-0" strokeWidth={2.25} /> : null}
      {isDoctor && href ? <span className="sr-only"> {newTabLabel}</span> : null}
    </>
  );

  // while loading, the label stays in place (invisible) so the button keeps its width
  const content = loading ? (
    <>
      <span className="invisible inline-flex items-center gap-2">{inner}</span>
      <span className="absolute inset-0 grid place-items-center">
        <LoaderCircle aria-hidden="true" className="size-5 animate-spin motion-reduce:animate-none" />
        <span className="sr-only">{loadingLabel}</span>
      </span>
    </>
  ) : (
    inner
  );

  if (href) {
    return (
      <a
        ref={ref}
        href={inactive ? undefined : href}
        aria-disabled={disabled || undefined}
        aria-busy={loading || undefined}
        className={classes}
        {...(isDoctor ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
        onClick={loading ? (e) => e.preventDefault() : rest.onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      aria-busy={loading || undefined}
      className={classes}
      {...rest}
      onClick={loading ? undefined : rest.onClick}
    >
      {content}
    </button>
  );
});
