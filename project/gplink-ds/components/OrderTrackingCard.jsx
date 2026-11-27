'use client';

import { useEffect, useState } from 'react';
import { Check, Clock, MapPin, ShieldCheck, Truck, X } from 'lucide-react';

/**
 * GPLink OrderTrackingCard — 4-step lifecycle stepper + QR pickup panel.
 *
 * PRIVACY: by design this component accepts no medicine names, diagnosis or
 * doctor's notes. Tracking surfaces show operational milestones only.
 *
 * Colour logic: amber = the pharmacy is working (Pending, Accepted, Preparing) ·
 * blue = the patient's move (Ready for pickup, En route) ·
 * green = complete (Dispensed, Delivered) · rose = stopped (Cancelled).
 *
 * 'pending' (v1.1) = placed and paid, not yet accepted by the pharmacy: no step is reached yet.
 *
 * @typedef {'pending'|'accepted'|'preparing'|'ready'|'dispensed'|'enRoute'|'delivered'|'cancelled'} OrderStatus
 * @typedef {object} OrderTrackingCardProps
 * @property {string} orderId                      'GP-2026-0931'
 * @property {OrderStatus} status
 * @property {'pickup'|'delivery'} [fulfilment='pickup']
 * @property {string} pharmacyName                 'GP Pharmacy · Mid Valley'
 * @property {number} itemCount
 * @property {Partial<Record<OrderStatus, string>>} [timestamps]  pre-formatted, e.g. { accepted: '10:42' }
 * @property {'accepted'|'preparing'|'ready'|'enRoute'} [cancelledStep='preparing']  where a cancelled order stopped
 * @property {string} [cancelReason='oos']
 * @property {{ node: import('react').ReactNode, code: string, expiresAt?: string|number|Date }} [qr]
 *   `node` is your rendered QR, e.g. <QRCodeSVG value={signedToken} /> from qrcode.react.
 *   The panel shows only for pickup orders in the 'ready' state.
 * @property {'en'|'ms'} [locale='en']
 */

const FLOW = {
  pickup: ['accepted', 'preparing', 'ready', 'dispensed'],
  delivery: ['accepted', 'preparing', 'enRoute', 'delivered'],
};

const TONE_OF = {
  pending: 'warning',
  accepted: 'warning',
  preparing: 'warning',
  ready: 'info',
  enRoute: 'info',
  dispensed: 'success',
  delivered: 'success',
  cancelled: 'critical',
};

const TONE = {
  warning: { pill: 'bg-warning-soft text-warning-ink ring-warning-border', bar: 'bg-warning', fill: 'bg-warning text-warning-on', halo: 'ring-warning-soft' },
  info: { pill: 'bg-info-soft text-info-ink ring-info-border', bar: 'bg-info', fill: 'bg-info text-info-on', halo: 'ring-info-soft' },
  success: { pill: 'bg-success-soft text-success-ink ring-success-border', bar: 'bg-success', fill: 'bg-success text-success-on', halo: 'ring-success-soft' },
  critical: { pill: 'bg-critical-soft text-critical-ink ring-critical-border', bar: 'bg-critical', fill: 'bg-critical text-critical-on', halo: 'ring-critical-soft' },
};

const COPY = {
  en: {
    order: 'Order',
    pickup: 'Pickup',
    delivery: 'Delivery',
    items: (n) => (n === 1 ? '1 item' : `${n} items`),
    step: {
      pending: 'Waiting for the pharmacy',
      accepted: 'Accepted',
      preparing: 'Preparing',
      ready: 'Ready for pickup',
      dispensed: 'Dispensed',
      enRoute: 'En route',
      delivered: 'Delivered',
      cancelled: 'Cancelled',
    },
    reason: { oos: 'Out of stock' },
    qrTitle: 'Pickup code',
    expiresIn: (left) => `Expires in ${left}`,
    expired: 'Code expired — refresh for a new one',
    hourUnit: 'h',
    privacy: 'Order milestones only — we never show diagnosis or doctor’s notes here.',
  },
  ms: {
    order: 'Pesanan',
    pickup: 'Ambil di farmasi',
    delivery: 'Penghantaran',
    items: (n) => `${n} item`,
    step: {
      pending: 'Menunggu farmasi',
      accepted: 'Diterima',
      preparing: 'Sedang disediakan',
      ready: 'Sedia untuk diambil',
      dispensed: 'Diserahkan',
      enRoute: 'Dalam perjalanan',
      delivered: 'Telah dihantar',
      cancelled: 'Dibatalkan',
    },
    reason: { oos: 'Kehabisan stok' },
    qrTitle: 'Kod pengambilan',
    expiresIn: (left) => `Tamat dalam ${left}`,
    expired: 'Kod tamat tempoh — muat semula untuk kod baharu',
    hourUnit: 'j',
    privacy: 'Status pesanan sahaja — diagnosis atau nota doktor tidak dipaparkan di sini.',
  },
};

// Shown in both languages on every QR panel, the user's locale first.
const QR_HINT = {
  en: 'Present this QR at the pharmacy counter',
  ms: 'Tunjukkan kod QR ini di kaunter farmasi',
};

function useRemaining(expiresAt) {
  const target = expiresAt ? new Date(expiresAt).getTime() : null;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (target == null) return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [target]);
  return target == null ? null : Math.max(0, target - now);
}

function formatRemaining(ms, hourUnit) {
  const totalMin = Math.floor(ms / 60000);
  if (totalMin >= 60) return `${Math.floor(totalMin / 60)}${hourUnit} ${String(totalMin % 60).padStart(2, '0')}m`;
  return `${totalMin}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
}

function Stepper({ steps, current, cancelled, complete, tone, t, timestamps }) {
  return (
    <ol className="grid grid-cols-4">
      {steps.map((key, i) => {
        const done = i < current || (complete && i === current);
        const here = i === current && !complete;
        const reached = i <= current;

        let node = 'bg-surface text-ink-secondary ring-2 ring-inset ring-line-strong';
        if (cancelled && i < current) node = 'bg-slate-500 text-white';
        else if (cancelled && here) node = `${TONE.critical.fill} ring-4 ${TONE.critical.halo}`;
        else if (done) node = tone.fill;
        else if (here) node = `${tone.fill} ring-4 ${tone.halo}`;

        const bar = !reached ? 'bg-slate-200' : cancelled ? 'bg-slate-300' : tone.bar;
        const label = cancelled && here ? t.step.cancelled : t.step[key];
        const labelClass = cancelled && here
          ? 'font-semibold text-critical-ink'
          : reached
            ? 'font-semibold text-ink-heading'
            : 'text-ink-secondary';

        return (
          <li
            key={key}
            className="relative flex min-w-0 flex-col items-center gap-2 px-1 text-center"
            aria-current={here && !cancelled ? 'step' : undefined}
          >
            {i > 0 ? <span aria-hidden="true" className={`absolute right-1/2 top-3 h-1 w-full -translate-y-1/2 ${bar}`} /> : null}
            <span className={`relative grid size-6 place-items-center rounded-full text-[11px] font-bold ${node}`}>
              {done ? (
                <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
              ) : cancelled && here ? (
                <X className="size-3.5" strokeWidth={3} aria-hidden="true" />
              ) : here ? (
                <span className="size-2 rounded-full bg-current" aria-hidden="true" />
              ) : (
                i + 1
              )}
            </span>
            <span className={`text-balance text-caption ${labelClass}`}>{label}</span>
            {reached && timestamps[key] ? (
              <span className="-mt-1.5 text-caption tabular-nums text-ink-secondary">{timestamps[key]}</span>
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}

export function OrderTrackingCard({
  orderId,
  status,
  fulfilment = 'pickup',
  pharmacyName,
  itemCount,
  timestamps = {},
  cancelledStep = 'preparing',
  cancelReason = 'oos',
  qr,
  locale = 'en',
  className = '',
}) {
  const t = COPY[locale] ?? COPY.en;
  const steps = FLOW[fulfilment] ?? FLOW.pickup;
  const cancelled = status === 'cancelled';
  // pending: nothing reached yet, so every node stays hollow
  const current = status === 'pending' ? -1 : Math.max(0, steps.indexOf(cancelled ? cancelledStep : status));
  const complete = !cancelled && current === steps.length - 1;
  const tone = TONE[TONE_OF[status] ?? 'warning'];
  const remaining = useRemaining(qr?.expiresAt);
  const showQr = Boolean(qr) && fulfilment === 'pickup' && status === 'ready';
  const expired = remaining === 0;
  const FulfilmentIcon = fulfilment === 'pickup' ? MapPin : Truck;
  const statusLabel = cancelled ? `${t.step.cancelled} · ${t.reason[cancelReason] ?? cancelReason}` : t.step[status];
  const hintOrder = locale === 'ms' ? ['ms', 'en'] : ['en', 'ms'];

  const expiryClass = expired
    ? 'bg-critical-soft text-critical-ink'
    : remaining != null && remaining < 15 * 60000
      ? 'bg-warning text-warning-on'
      : 'bg-white/10 text-white ring-1 ring-inset ring-white/25';

  return (
    <section
      aria-label={`${t.order} ${orderId}`}
      className={`overflow-hidden rounded-lg border border-line bg-surface shadow-card ${className}`}
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line p-5">
        <div className="min-w-0">
          <p className="text-caption font-medium tabular-nums text-ink-secondary">
            {t.order} {orderId}
          </p>
          <h3 className="mt-0.5 text-h2 text-ink-heading">{pharmacyName}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-body-sm text-ink-secondary">
            <FulfilmentIcon className="size-4" aria-hidden="true" />
            {fulfilment === 'pickup' ? t.pickup : t.delivery} · {t.items(itemCount)}
          </p>
        </div>
        <span
          role="status"
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-semibold ring-1 ring-inset ${tone.pill}`}
        >
          <span aria-hidden="true" className={`size-1.5 rounded-full ${tone.bar}`} />
          {statusLabel}
        </span>
      </header>

      <div className="p-5">
        <Stepper
          steps={steps}
          current={current}
          cancelled={cancelled}
          complete={complete}
          tone={tone}
          t={t}
          timestamps={timestamps}
        />
      </div>

      {showQr ? (
        <div className="mx-5 mb-5 flex flex-wrap items-center gap-x-5 gap-y-4 rounded-lg bg-surface-inverse p-4">
          <div className="mx-auto w-44 shrink-0 rounded-md bg-white p-2.5">
            <div className="aspect-square [&>*]:block [&>*]:size-full">{qr.node}</div>
          </div>
          <div className="flex min-w-0 flex-[1_1_12.5rem] flex-col items-start gap-2 text-ink-inverse">
            <p className="text-caption font-medium text-navy-200">{t.qrTitle}</p>
            <p className="text-h1 font-bold tracking-[0.08em] tabular-nums">{qr.code}</p>
            {remaining != null ? (
              <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-semibold tabular-nums ${expiryClass}`}>
                <Clock className="size-3.5" aria-hidden="true" />
                {expired ? t.expired : t.expiresIn(formatRemaining(remaining, t.hourUnit))}
              </span>
            ) : null}
            <div className="mt-1 space-y-0.5">
              {hintOrder.map((lang, i) => (
                <p key={lang} lang={lang} className={i === 0 ? 'text-body-sm font-semibold' : 'text-body-sm text-navy-200'}>
                  {QR_HINT[lang]}
                </p>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <p className="flex items-start gap-2 border-t border-line bg-canvas px-5 py-3 text-caption text-ink-secondary">
        <ShieldCheck className="mt-px size-4 shrink-0 text-clinical" aria-hidden="true" />
        {t.privacy}
      </p>
    </section>
  );
}
