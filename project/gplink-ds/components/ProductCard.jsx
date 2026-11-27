import { Plus } from 'lucide-react';
import { Button } from './Button';

/**
 * GPLink ProductCard — OTC / Rx listing tile.
 *
 * Bilingual-ready: no fixed widths or heights on text, names clamp to two lines,
 * the CTA wraps. Lay cards out with
 *   grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-4   (min 176px per card)
 *
 * Rx items never add straight to cart — the CTA opens details so the pharmacist
 * can verify the prescription. Out-of-stock items fall back to a secondary "View details".
 *
 * @typedef {object} ProductCardProps
 * @property {string} name                         'Medipharm Ibuprofen'
 * @property {'otc'|'rx'} [kind='otc']
 * @property {string} [strength]                   '200mg'
 * @property {string} [pack]                       '24 tablets' — rendered as "200mg · 24 tablets"
 * @property {number} price                        12.4 → "MYR 12.40"
 * @property {string} imageSrc
 * @property {string} [imageAlt]
 * @property {{ status: 'in'|'low'|'out', branch: string, qty?: number }} stock
 * @property {string} [href]                       product page — the whole card becomes the link target
 * @property {() => void} [onAction]               Add to cart (OTC) / View details (Rx, out of stock)
 * @property {'en'|'ms'} [locale='en']
 * @property {boolean} [strictCta=false]           AA-strict CTA fill, see Button
 */

const COPY = {
  en: {
    otc: 'OTC',
    rx: 'Rx',
    rxHint: 'Prescription required',
    add: 'Add to cart',
    view: 'View details',
    stock: {
      in: (branch) => `In stock at ${branch} Branch`,
      low: (branch, qty) => `Only ${qty} left at ${branch} Branch`,
      out: (branch) => `Out of stock at ${branch} Branch`,
    },
  },
  ms: {
    otc: 'OTC',
    rx: 'Rx',
    rxHint: 'Perlu preskripsi',
    add: 'Tambah ke troli',
    view: 'Lihat butiran',
    stock: {
      in: (branch) => `Ada stok di Cawangan ${branch}`,
      low: (branch, qty) => `Tinggal ${qty} di Cawangan ${branch}`,
      out: (branch) => `Kehabisan stok di Cawangan ${branch}`,
    },
  },
};

const BADGE = {
  otc: 'bg-action-soft text-action-ink ring-action-200',
  rx: 'bg-clinical-50 text-clinical-800 ring-clinical-200',
};

const STOCK = {
  in: { dot: 'bg-success', text: 'text-success-ink' },
  low: { dot: 'bg-warning', text: 'text-warning-ink' },
  out: { dot: 'bg-critical', text: 'text-critical-ink' },
};

export const formatMYR = (amount) =>
  `MYR\u00A0${Number(amount).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function ProductCard({
  name,
  kind = 'otc',
  strength,
  pack,
  price,
  imageSrc,
  imageAlt = '',
  stock = { status: 'in', branch: '' },
  href,
  onAction,
  locale = 'en',
  strictCta = false,
  className = '',
}) {
  const t = COPY[locale] ?? COPY.en;
  const isRx = kind === 'rx';
  const isOut = stock.status === 'out';
  const canAdd = !isRx && !isOut;
  const tone = STOCK[stock.status] ?? STOCK.in;
  const spec = [strength, pack].filter(Boolean).join(' · ');

  return (
    <article
      className={`group relative flex h-full min-w-0 flex-col gap-3 rounded-lg border border-line bg-surface p-3 shadow-card transition-shadow duration-base ease-standard hover:shadow-raised ${className}`}
    >
      <div className="relative aspect-square overflow-hidden rounded-md bg-surface">
        <img
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          className={`size-full object-contain p-2 ${isOut ? 'opacity-50' : ''}`}
        />
        <span
          className={`absolute left-2 top-2 rounded-sm px-2 py-0.5 text-caption font-bold ring-1 ring-inset ${BADGE[kind]}`}
          title={isRx ? t.rxHint : undefined}
        >
          {isRx ? t.rx : t.otc}
          {isRx ? <span className="sr-only">: {t.rxHint}</span> : null}
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="line-clamp-2 min-h-[2.75em] text-body-lg font-semibold leading-snug text-ink-heading">
          {href ? (
            <a
              href={href}
              className="after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-line-focus"
            >
              {name}
            </a>
          ) : (
            name
          )}
        </h3>
        {spec ? <p className="text-body-sm text-ink-secondary">{spec}</p> : null}
        <p className={`mt-1 flex items-start gap-1.5 text-caption font-medium ${tone.text}`}>
          <span aria-hidden="true" className={`mt-[0.3em] size-2 shrink-0 rounded-full ${tone.dot}`} />
          {t.stock[stock.status]?.(stock.branch, stock.qty)}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <p className="text-h2 font-bold tabular-nums text-ink-heading">{formatMYR(price)}</p>
        <Button
          size="sm"
          fullWidth
          variant={isOut ? 'secondary' : 'primary'}
          strict={strictCta}
          icon={canAdd ? <Plus className="size-4" strokeWidth={2.5} /> : undefined}
          onClick={onAction}
          className="relative z-10"
        >
          {canAdd ? t.add : t.view}
        </Button>
      </div>
    </article>
  );
}
