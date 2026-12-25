import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import logoAsset from "../assets/economic-group-logo.jpg.asset.json";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Solutions", to: "/logistics" },
  { label: "Industries", to: "/industries" },
  { label: "Sustainability", to: "/sustainability" },
  { label: "Why Economic", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${compact ? "is-compact" : ""}`}>
      <div className="site-container flex h-full items-center justify-between gap-6">
        <Link to="/" aria-label="Economic Group home" className="shrink-0">
          <img src={logoAsset.url} alt="Economic Group" className="brand-logo" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <Link key={`${item.label}-${item.to}`} to={item.to} className="nav-link" activeProps={{ className: "is-active" }}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/contact" className="button-primary hidden lg:inline-flex">
            Get a Consultation <ArrowRight size={16} />
          </Link>
          <button className="menu-button xl:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav xl:hidden" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link key={`${item.label}-${item.to}`} to={item.to} onClick={() => setOpen(false)} className="mobile-nav-link">
              {item.label}<ArrowRight size={16} />
            </Link>
          ))}
          <Link to="/contact" onClick={() => setOpen(false)} className="button-primary mt-3 justify-center">Get a Consultation</Link>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <img src={logoAsset.url} alt="Economic Group" className="footer-logo" loading="lazy" />
          <p className="mt-6 max-w-sm text-sm leading-7 text-footer-muted">Integrated logistics, enterprise and environmental solutions serving businesses across India.</p>
        </div>
        <FooterLinks title="Company" links={[["About Us", "/about"], ["Why Economic", "/about"], ["Sustainability", "/sustainability"], ["Contact", "/contact"]]} />
        <FooterLinks title="Solutions" links={[["Economic Logistics", "/logistics"], ["Economic Enterprises", "/enterprises"], ["Enviro Solutions", "/enviro-solutions"], ["Industries", "/industries"]]} />
        <div>
          <h2 className="footer-heading">Contact</h2>
          <div className="mt-5 space-y-4 text-sm text-footer-muted">
            <p className="flex gap-3"><MapPin size={17} className="mt-1 shrink-0 text-gold" />A-104, Steel Chambers, Plot No 514, KWC Road, Kalamboli, Navi Mumbai - 410218</p>
            <a className="flex gap-3 hover:text-gold" href="tel:+919321809438"><Phone size={17} className="shrink-0 text-gold" />9321809438</a>
            <a className="flex gap-3 hover:text-gold" href="mailto:sainaath@economic-logistics.in"><Mail size={17} className="shrink-0 text-gold" />sainaath@economic-logistics.in</a>
          </div>
        </div>
      </div>
      <div className="border-t border-footer-line"><div className="site-container flex flex-col justify-between gap-2 py-6 text-xs text-footer-muted sm:flex-row"><p>© 2026 Economic Group. All Rights Reserved.</p><p>Monday–Saturday · 10:00 AM–6:00 PM</p></div></div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: readonly (readonly [string, string])[] }) {
  return <div><h2 className="footer-heading">{title}</h2><nav className="mt-5 flex flex-col gap-3">{links.map(([label, to]) => <Link key={`${label}-${to}`} to={to} className="text-sm text-footer-muted hover:text-gold">{label}</Link>)}</nav></div>;
}

export function PageIntro({ eyebrow, title, description, image, children }: { eyebrow: string; title: string; description: string; image: string; children?: ReactNode }) {
  return <main><section className="inner-hero"><img src={image} alt="" className="inner-hero-image" /><div className="hero-overlay" /><div className="site-container relative z-10 py-24 md:py-36"><p className="eyebrow text-gold">{eyebrow}</p><h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight text-hero md:text-6xl">{title}</h1><p className="mt-6 max-w-2xl text-base leading-8 text-hero-muted md:text-lg">{description}</p></div></section>{children}</main>;
}

export function ContactBand() {
  return <section className="contact-band"><div className="site-container flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center"><div><p className="eyebrow text-gold">Start a conversation</p><h2 className="mt-3 max-w-2xl text-3xl font-semibold text-hero md:text-4xl">Let’s build a better solution together.</h2></div><Link to="/contact" className="button-gold">Talk to Our Team <ArrowRight size={18} /></Link></div></section>;
}