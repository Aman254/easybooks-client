import { ClipboardCheck, RotateCcw, Truck, Wallet, type LucideIcon } from 'lucide-react'
import { formatPrice } from '@/lib/books'
import { storeDetails } from '@/lib/site'

const reasons: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Truck,
    title: `Free delivery over ${formatPrice(storeDetails.freeShippingThreshold)}`,
    body: 'Standard delivery across India, with every book packed so it arrives in the condition it was listed.',
  },
  {
    icon: Wallet,
    title: 'Pay your way',
    body: 'UPI, debit and credit cards, net banking, and cash on delivery on eligible orders.',
  },
  {
    icon: ClipboardCheck,
    title: 'Condition you can trust',
    body: 'Every used book is inspected and described with its real wear, marks and any missing pages.',
  },
  {
    icon: RotateCcw,
    title: `${storeDetails.returnWindowDays}-day easy returns`,
    body: `Not the right copy? Return it within ${storeDetails.returnWindowDays} days of delivery for a refund to your original payment method.`,
  },
]

export function WhyFolio() {
  return (
    <section id="why-folio" aria-labelledby="why-heading" className="scroll-mt-14 border-t border-line">
      <div className="px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
        <p className="text-xs font-bold tracking-widest text-primary uppercase">Why Folio</p>
        <h2 id="why-heading" className="mt-2 max-w-2xl text-2xl font-black tracking-tight sm:text-3xl">
          Shopping for books, made simple
        </h2>
      </div>

      <ul className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex flex-col gap-4 bg-card p-5 sm:p-6">
            <span className="flex size-10 items-center justify-center rounded-xl border border-ink bg-accent">
              <Icon aria-hidden="true" className="size-4 text-ink" />
            </span>
            <h3 className="text-base font-bold tracking-tight">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
