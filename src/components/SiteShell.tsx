import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import type { ReactNode } from 'react';
import logo from '@/assets/logo.png';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-container grid gap-12 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link to="/" className="inline-block">
            <img src={logo} alt="Economic Group" className="footer-logo" loading="lazy" />
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-footer-muted">
            Integrated Logistics, Enterprise and Waste Management Solutions serving businesses across India.
          </p>
        </div>

        <FooterLinks
          title="Quick Links"
          links={[
            ['Home', '/'],
            ['About Us', '/about'],
            ['Why Economic Group', '/about'],
            ['Contact Us', '/contact'],
          ]}
        />

        <FooterLinks
          title="Our Divisions"
          links={[
            ['Logistics', '/logistics'],
            ['Enterprises', '/enterprises'],
            ['Enviro Solutions', '/enviro'],
          ]}
        />

        <div>
          <h2 className="footer-heading">Contact</h2>
          <div className="mt-5 space-y-4 text-sm text-footer-muted">
            <p className="flex gap-3">
              <MapPin size={17} className="mt-1 shrink-0 text-gold" />
              Office No: A-104, 1st floor, Steel Chamber, Plot No.514, KWC Road Kalamboli, Navi Mumbai - 410218.
            </p>
            <div className="flex gap-3">
              <Phone size={17} className="mt-0.5 shrink-0 text-gold" />
              <div className="flex flex-col gap-1">
                <a className="hover:text-gold" href="tel:+919594319955">
                  +91 9594319955
                </a>
                <a className="hover:text-gold" href="tel:+917666931808">
                  +91 7666931808
                </a>
              </div>
            </div>
            <a className="flex gap-3 hover:text-gold" href="mailto:rahul.t@economic-logistics.in">
              <Mail size={17} className="shrink-0 text-gold" />
              rahul.t@economic-logistics.in
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-footer-line">
        <div className="site-container flex flex-col justify-between gap-2 py-6 text-xs text-footer-muted sm:flex-row">
          <p>© {currentYear} Economic Group. All Rights Reserved.</p>
          <p>Monday–Saturday · 10:00 AM–6:00 PM</p>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: readonly (readonly [string, string])[];
}) {
  return (
    <div>
      <h2 className="footer-heading">{title}</h2>
      <nav className="mt-5 flex flex-col gap-3">
        {links.map(([label, to]) => (
          <Link
            key={`${label}-${to}`}
            to={to}
            className="text-sm text-footer-muted hover:text-gold"
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  children?: ReactNode;
}) {
  return (
    <main className="pt-[5.5rem]">
      <section className="inner-hero">
        <img src={image} alt="" className="inner-hero-image" />
        <div className="hero-overlay" />
        <div className="site-container relative z-10 py-24 md:py-36">
          {eyebrow && <p className="eyebrow text-gold">{eyebrow}</p>}
          <h1 className={`${eyebrow ? 'mt-4' : ''} max-w-4xl text-4xl font-semibold leading-tight text-hero md:text-6xl`}>
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-hero-muted md:text-lg">
            {description}
          </p>
        </div>
      </section>
      {children}
    </main>
  );
}

export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="site-container flex flex-col items-start justify-between gap-8 py-16 md:flex-row md:items-center">
        <div>
          <p className="eyebrow text-gold">Start a conversation</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-hero md:text-4xl">
            Let’s build a better solution together.
          </h2>
        </div>
        <Link to="/contact" className="button-gold">
          Talk to Our Team <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export default SiteFooter;
