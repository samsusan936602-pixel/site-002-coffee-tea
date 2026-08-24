"use client";

import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import {
  FaApplePay,
  FaCcAmex,
  FaCcDiscover,
  FaCcMastercard,
  FaCcVisa,
  FaPaypal,
} from "react-icons/fa";

const shopLinks = [
  { label: "Signature Blends", href: "/shop?cat=signature" },
  { label: "Classic Teas", href: "/shop?cat=classics" },
  { label: "Oolong Teas", href: "/shop?cat=oolong" },
  { label: "Green Teas", href: "/shop?cat=green" },
  { label: "Herbal & Caffeine-Free", href: "/shop?cat=herbal" },
  { label: "Iced Tea", href: "/shop?cat=iced" },
];
const supportLinks = [
  { label: "Contact Us", href: "/about" },
  { label: "Shipping Policy", href: "/terms" },
  { label: "Returns", href: "/returns" },
  { label: "FAQ", href: "/about" },
];
const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Refund Policy", href: "/refund" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Cookie Policy", href: "/terms" },
];

const paymentMethods = [
  { label: "Visa", value: "visa", Icon: FaCcVisa, color: "#1434CB" },
  { label: "Mastercard", value: "mastercard", Icon: FaCcMastercard, color: "#EB001B" },
  { label: "American Express", value: "amex", Icon: FaCcAmex, color: "#2E77BC" },
  { label: "Discover", value: "discover", Icon: FaCcDiscover, color: "#F76B1C" },
  { label: "PayPal", value: "paypal", Icon: FaPaypal, color: "#003087" },
  { label: "Apple Pay", value: "apple-pay", Icon: FaApplePay, color: "#111111" },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-bg-primary)] border-t border-[var(--color-border)] mt-auto">
      <div className="section-elevated border-b border-[var(--color-border)]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-4xl lg:text-5xl mb-4"><span className="metal-text">JOIN THE LIST</span></h2>
            <p className="text-[var(--color-text-secondary)] mb-8 text-sm">Get 10% off your first order plus exclusive drops, tips, and early access to new arrivals.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="ENTER YOUR EMAIL" className="input-brand flex-1 rounded-sm px-4 py-3 text-sm uppercase tracking-wider" />
              <button type="submit" className="btn-brand bg-[var(--color-brand-cta)] text-white hover:opacity-90 px-8 py-3 rounded-sm text-sm uppercase tracking-wider glow-cta">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 lg:col-span-1">
            <Link href="/" className="font-display text-3xl tracking-wider text-[var(--color-text-primary)] hover:text-[var(--color-brand-cta)] transition-colors">VELORA HUB</Link>
            <p className="mt-4 text-xs text-[var(--color-text-secondary)] leading-relaxed">Shop premium coffee and tea accessories. Quality craftsmanship meets modern design.</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mb-4">Shop</h4>
            <ul className="space-y-2">{shopLinks.map((l) => <li key={`${l.href}-${l.label}`}><Link href={l.href} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-cta)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mb-4">Support</h4>
            <ul className="space-y-2">{supportLinks.map((l) => <li key={`${l.href}-${l.label}`}><Link href={l.href} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-cta)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mb-4">Legal</h4>
            <ul className="space-y-2">{legalLinks.map((l) => <li key={`${l.href}-${l.label}`}><Link href={l.href} className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-brand-cta)] transition-colors">{l.label}</Link></li>)}</ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-[var(--color-text-secondary)] mb-4">Company Information</h4>
            <ul className="space-y-3">
              <li className="text-sm font-medium text-[var(--color-text-primary)]">VELORA HUB</li>
              <li className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]"><MapPin size={16} className="mt-0.5 flex-shrink-0 text-[var(--color-brand-cta)]" /><span>3550 Market St Suite 335<br />West Valley City, UT 84119<br />Salt Lake County</span></li>
              <li className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]"><Mail size={16} className="flex-shrink-0 text-[var(--color-brand-cta)]" /><a href="mailto:support@velorahuble.com" className="hover:text-[var(--color-brand-cta)] transition-colors">support@velorahuble.com</a></li>
              <li className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]"><Phone size={16} className="flex-shrink-0 text-[var(--color-brand-cta)]" /><a href="tel:+13072205428" className="hover:text-[var(--color-brand-cta)] transition-colors">+1 (307) 220-5428</a></li>
              <li className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]"><Globe size={16} className="flex-shrink-0 text-[var(--color-brand-cta)]" /><a href="https://velorahuble.com" target="_blank" rel="noreferrer" className="hover:text-[var(--color-brand-cta)] transition-colors">velorahuble.com</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-[var(--color-border)]">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[var(--color-text-secondary)]">© {new Date().getFullYear()} VELORA HUB. All rights reserved. West Valley City, UT.</p>
            <div
              role="group"
              aria-label="Accepted payment methods"
              data-payment-layout="responsive"
              className="flex max-w-full flex-wrap items-center justify-center gap-1.5 md:justify-end"
            >
              {paymentMethods.map(({ label, value, Icon, color }) => (
                <span
                  key={value}
                  role="img"
                  aria-label={label}
                  title={label}
                  data-payment-logo={value}
                  className="flex h-9 w-12 shrink-0 items-center justify-center rounded-[5px] border border-[var(--color-border)] bg-white shadow-[0_1px_2px_rgba(44,24,16,0.08)]"
                >
                  <Icon
                    aria-hidden="true"
                    focusable="false"
                    className="h-6 w-8"
                    style={{ color }}
                  />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
