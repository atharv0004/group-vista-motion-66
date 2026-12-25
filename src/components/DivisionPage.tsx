import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Globe,
  MapPin,
  Package,
  Recycle,
  ShieldCheck,
  Ship,
  ShoppingBag,
  Truck,
  Users,
  Warehouse,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { ContactBand, PageIntro } from '@/components/SiteShell';
import CompanySlider from '@/components/CompanySlider';
import type { DivisionClient, DivisionService } from '@/data/divisions';
import type { ReactNode } from 'react';

interface DivisionPageProps {
  eyebrow?: string;
  title: string;
  subtitle: string;
  description: string;
  mission: string;
  heroImage: string;
  features: string[];
  services: DivisionService[];
  clients: DivisionClient[];
  extraSection?: ReactNode;
}

function getServiceIcon(title: string): LucideIcon {
  const lower = title.toLowerCase();
  if (lower.includes('road') || lower.includes('transport') || lower.includes('ftl')) return Truck;
  if (lower.includes('warehous')) return Warehouse;
  if (lower.includes('manpower')) return Users;
  if (lower.includes('sea') || lower.includes('global')) return Ship;
  if (lower.includes('wooden') || lower.includes('packaging') || lower.includes('pallet'))
    return Package;
  if (lower.includes('equipment') || lower.includes('machinery')) return Wrench;
  if (lower.includes('commodity') || lower.includes('trading')) return ShoppingBag;
  if (lower.includes('waste')) return Recycle;
  if (lower.includes('site')) return MapPin;
  if (lower.includes('climate')) return Globe;
  if (lower.includes('destruction') || lower.includes('certified')) return ShieldCheck;
  return CheckCircle2;
}

export function DivisionPage({
  eyebrow,
  title,
  subtitle,
  description,
  mission,
  heroImage,
  features,
  services,
  clients,
  extraSection,
}: DivisionPageProps) {
  return (
    <PageIntro
      eyebrow={eyebrow}
      title={title}
      description={`${subtitle}. ${description}`}
      image={heroImage}
    >
      {/* Mission & Key Highlights */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            {/* Mission Card (Deep Forest Green Accent) */}
            <div className="flex flex-col justify-between rounded-2xl bg-primary p-8 text-white shadow-xl md:p-10">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-gold">
                  Our Mission
                </span>
                <h2 className="mt-5 text-3xl font-extrabold text-white">
                  Purpose-Driven Execution
                </h2>
                <p className="mt-5 leading-8 text-white/85">{mission}</p>
              </div>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-extrabold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:brightness-95"
                >
                  Contact Us <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            {/* Key Highlights Card (Warm Cream + Green/Gold Badges) */}
            <div className="rounded-2xl border border-primary/10 bg-[#FAF7F0] p-8 shadow-md md:p-10">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                Capabilities
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-primary sm:text-3xl">
                Key Highlights
              </h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-primary/10 bg-white p-3.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:border-gold hover:shadow-md"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <CheckCircle2 size={15} />
                    </span>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services — VRL-Inspired Green, Gold & White Icon Cards */}
      <section id="services" className="section bg-[#FAF7F0] scroll-mt-24">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              What We Deliver
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-primary sm:text-4xl">Our Services</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Comprehensive solutions designed to meet your specific needs and drive success.
            </p>
          </div>

          <div
            className={`mt-12 grid gap-6 ${
              services.length === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2 lg:gap-7'
            }`}
          >
            {services.map((service) => {
              const Icon = getServiceIcon(service.title);
              return (
                <article
                  key={service.title}
                  className={`group flex flex-col justify-between rounded-2xl border border-primary/15 bg-white text-foreground shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                    services.length === 3 ? 'p-7 xl:p-8' : 'p-8 md:p-10'
                  }`}
                >
                  <div>
                    {/* Circular Icon Medallion + Title (VRL Style) */}
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-primary shadow-sm">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                      <h3 className="text-xl font-extrabold leading-snug text-primary">
                        {service.title}
                      </h3>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
                      {service.description}
                    </p>

                    <ul className="mt-6 space-y-2.5">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm font-medium text-foreground/90"
                        >
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-accent-foreground shadow-sm transition-all hover:bg-primary hover:text-white group-hover:gap-3"
                    >
                      Enquire Now <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {extraSection}

      {/* Trusted by Customers */}
      <section className="section bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Our Partners
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-primary sm:text-4xl">
              Trusted by Customers
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              We&apos;re proud to partner with leading companies across various industries.
            </p>
          </div>
          <div className="mt-10">
            <CompanySlider clients={clients} />
          </div>
        </div>
      </section>

      <ContactBand />
    </PageIntro>
  );
}

export default DivisionPage;
