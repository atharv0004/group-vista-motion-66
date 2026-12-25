import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Package,
  Recycle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import heroImage from '@/assets/economic-hero.jpg';
import logisticsImage from '@/assets/economic-logistics.jpg';
import enterprisesImage from '@/assets/economic-enterprises.jpg';
import enviroImage from '@/assets/economic-enviro.jpg';
import { ContactBand } from '@/components/SiteShell';
import { featuredHomeClients } from '@/data/divisions';
import { usePageMeta } from '@/hooks/use-page-meta';

const categories = [
  {
    id: 'logistics',
    title: 'ECONOMIC LOGISTICS',
    ctaLabel: 'Know more',
    description: 'Integrated Transport & Logistics Solutions Across India',
    href: '/logistics',
    icon: Truck,
    features: [
      'Full Truck Load',
      'Trailers and ODC Vehicles',
      'Warehousing Solutions',
      'Sea Freight',
    ],
    image: logisticsImage,
  },
  {
    id: 'enterprises',
    title: 'ECONOMIC ENTERPRISES',
    ctaLabel: 'Know more',
    description: 'One Stop Solution For All Manpower & Operational Needs',
    href: '/enterprises',
    icon: Package,
    features: [
      'Wooden Packaging & Pallets',
      'Manpower Solutions',
      'Equipment Support',
      'Commodity Trading',
      'RTO & ODC Permissions (24 x 7 Support)',
    ],
    image: enterprisesImage,
  },
  {
    id: 'enviro',
    title: 'ECONOMIC ENVIRO SOLUTIONS',
    ctaLabel: 'Know more',
    description: 'Sustainable waste management solution for a green future',
    href: '/enviro',
    icon: Recycle,
    features: ['Waste Management', 'Eco-Friendly Recycling', 'Regulatory Compliance'],
    image: enviroImage,
  },
] as const;

const heroMetrics = [
  { number: '100', suffix: '+', label: 'Happy Clients', note: 'Across essential Indian sectors' },
  { number: '26', suffix: '+', label: 'States Served', note: 'Connected Pan-India network' },
  { number: '25', suffix: '+', label: 'Years Experience', note: 'Proven operational leadership' },
  { number: '95', suffix: '%', label: 'Success Rate', note: 'On-time & compliant delivery' },
] as const;

const Index = () => {
  usePageMeta({
    title: 'Economic Group - Logistics, Enterprises & Waste Management Solution',
    description:
      'Leading the way in Logistics, Enterprises and Waste Management Solution across Pan India Markets.',
  });

  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  const scrollToBusinessSolutions = () => {
    const element = document.getElementById('business-solutions');
    if (element) {
      const elementPosition = element.offsetTop - 88;
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <main>
      {/* Unified Hero Section — Tighter alignment, ALL CAPS ECONOMIC GROUP, rich green & gold accents */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-muted pt-48 sm:pt-52 lg:pt-56"
      >
        {/* Subtle decorative radial glow so hero feels alive, never flat */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[480px] w-[480px] rounded-full bg-gold/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-primary/10 blur-3xl"
        />

        <div className="site-container relative z-10 pb-12 lg:pb-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            {/* Left Editorial Copy */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center rounded-full border border-primary/15 bg-white px-4 py-1.5 shadow-sm"
              >
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-primary">
                  Logistics | Enterprises | Waste Management Solution
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08 }}
                aria-label="Welcome to Economic Group"
                className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-6xl xl:text-[4.85rem]"
              >
                <span className="mb-2 block font-sans text-xs font-extrabold uppercase tracking-[0.26em] text-[#B57B0C] sm:text-sm">
                  Welcome to
                </span>

                {/* Stacked wordmark with natural spacing */}
                <span className="block bg-gradient-to-r from-[#0A3A20] via-[#155E35] to-[#0D4A29] bg-clip-text text-transparent">
                  ECONOMIC
                </span>
                <span className="block bg-gradient-to-r from-[#B87D0E] via-[#D99B1C] to-[#9E6808] bg-clip-text text-transparent">
                  GROUP
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16 }}
                className="mt-5 max-w-xl text-base leading-8 text-foreground/80 sm:text-lg"
              >
                Leading the way in Logistics, Enterprises and Waste Management Solution across Pan
                India Markets.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="mt-7 flex flex-col gap-3 sm:flex-row"
              >
                <button
                  type="button"
                  onClick={scrollToBusinessSolutions}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90"
                >
                  Our Solutions <ArrowRight size={18} />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-extrabold text-accent-foreground shadow-md transition-all hover:-translate-y-0.5 hover:brightness-95"
                >
                  Get In Touch <ArrowRight size={18} />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="mt-7 flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground"
              >
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={16} className="text-primary" />
                  25+ Years Pan-India Experience
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={16} className="text-primary" />
                  24×7 Operational Support
                </span>
              </motion.div>
            </div>

            {/* Right Architectural Framed Hero Photo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12 }}
              className="relative mx-2.5 sm:mx-0"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 -right-2.5 h-full w-full rounded-2xl border-2 border-gold/70 sm:-top-3 sm:-right-3"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-20 w-20 rounded-bl-2xl bg-primary sm:-bottom-3 sm:-left-3 sm:h-28 sm:w-28"
              />

              <div className="relative overflow-hidden rounded-2xl bg-foreground shadow-[0_24px_60px_rgba(0,0,0,0.18)]">
                <motion.img
                  style={{ y: bgY }}
                  src={heroImage}
                  alt="Economic Group Pan-India logistics, enterprise and waste management operations"
                  className="aspect-[4/3] w-full scale-[1.16] object-cover sm:aspect-[16/11]"
                  width={1920}
                  height={1088}
                  fetchPriority="high"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 border-t border-white/25 pt-3 text-white sm:bottom-6 sm:left-6 sm:right-6">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                      Pan-India Network
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-white/95 sm:text-sm">
                      FTL Road | Warehousing | Wooden Packaging | Manpower | Sea Freight | Waste
                      Management
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Elevated Trust Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-12 rounded-2xl border border-primary/10 bg-white p-6 shadow-md sm:p-8 lg:mt-14"
          >
            <div className="grid grid-cols-2 gap-x-6 gap-y-6 md:grid-cols-4 md:gap-0 md:divide-x md:divide-border">
              {heroMetrics.map((metric, index) => (
                <div key={metric.label} className={index === 0 ? 'md:pr-8' : 'md:px-8'}>
                  <div className="flex items-baseline gap-0.5">
                    <strong className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
                      {metric.number}
                    </strong>
                    <span className="text-2xl font-extrabold text-gold sm:text-3xl">
                      {metric.suffix}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.12em] text-foreground">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{metric.note}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Business Solutions — Vibrant VRL-Inspired Green, Gold & White Cards */}
      <section id="business-solutions" className="section bg-[#FAF7F0]">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              Three Specialized Divisions
            </span>
            <h2 className="mt-4 text-3xl font-extrabold text-primary sm:text-4xl md:text-5xl">
              Our Business Solutions
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Discover our comprehensive range of services across three specialized divisions, each
              designed to drive success and innovation in your industry.
            </p>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <article
                  key={category.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-primary/15 bg-white text-foreground shadow-lg transform-gpu transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  {/* Top Image Banner */}
                  <div className="relative h-48 overflow-hidden bg-muted">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="block h-full w-full object-cover transform-gpu will-change-transform transition-transform duration-500 group-hover:scale-105"
                      width={1200}
                      height={912}
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute -inset-x-px -bottom-px top-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>

                  {/* Card Body with VRL-style Circular Icon Medallion (-mt-0.5 z-10 overlaps image bottom to prevent fractional-DPI subpixel seams) */}
                  <div className="relative z-10 -mt-0.5 flex flex-1 flex-col bg-white p-7">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary shadow-sm ring-1 ring-primary/15">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                      <h3 className="text-xl font-extrabold leading-snug text-primary">
                        {category.title}
                      </h3>
                    </div>

                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                      {category.description}
                    </p>

                    <ul className="mt-6 flex-1 space-y-2.5">
                      {category.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm font-medium text-foreground/90"
                        >
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <Link
                        to={category.href}
                        className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-2.5 text-sm font-bold text-accent-foreground shadow-sm transition-all hover:bg-primary hover:text-white group-hover:gap-3"
                      >
                        {category.ctaLabel} <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trusted By Industry Leaders — Client Logo Showcase on Homepage */}
      <section className="bg-white py-14 border-y border-border/80">
        <div className="site-container">
          <div className="text-center">
            <p className="eyebrow text-gold">Trusted Across India</p>
            <h2 className="mt-3 text-2xl font-bold text-primary sm:text-3xl">
              Partnering With Leading Brands
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {featuredHomeClients.map((client) => (
              <div
                key={client.name}
                className="flex h-24 items-center justify-center rounded-xl border border-border/70 bg-muted/40 p-4 transition-all hover:border-gold hover:bg-white hover:shadow-md"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  className="max-h-14 w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Building Tomorrow's Economy Today */}
      <section className="section bg-muted overflow-hidden">
        <div className="site-container grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr]">
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              ECONOMIC GROUP
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight text-primary sm:text-4xl md:text-5xl">
              Building Tomorrow&apos;s Economy Today
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-muted-foreground">
              With decades of combined experience across Logistics, Enterprise development, and
              Waste Management Solution, Economic Group stands at the forefront of innovation and
              sustainable growth.
            </p>
            <p className="mt-4 max-w-xl leading-8 text-muted-foreground">
              Our integrated approach ensures that every client receives comprehensive solutions
              tailored to their unique needs and challenges, delivered with excellence and
              reliability.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-primary/90"
              >
                Learn More About Us <ArrowRight size={17} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-extrabold text-accent-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:brightness-95"
              >
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="relative">
            <img
              src={logisticsImage}
              alt="Modern business solutions at Economic Group"
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl"
              width={1200}
              height={912}
              loading="lazy"
            />
            <div className="absolute -bottom-6 left-4 rounded-xl bg-primary p-6 text-primary-foreground shadow-2xl ring-2 ring-gold/60 sm:left-[-2rem]">
              <strong className="block text-3xl font-extrabold text-gold">25+</strong>
              <span className="mt-1 block text-xs font-semibold text-hero-muted">
                Years of Excellence
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <Stats />

      <ContactBand />
    </main>
  );
};

function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true);
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: 100, suffix: '+', label: 'Happy Clients' },
    { value: 26, suffix: '+', label: 'States Served' },
    { value: 25, suffix: '+', label: 'Years Experience' },
    { value: 95, suffix: '%', label: 'Success Rate' },
  ];

  return (
    <section ref={ref} className="bg-primary py-16 text-primary-foreground">
      <div className="site-container">
        <div className="mb-10">
          <p className="eyebrow text-gold">Our Impact Across India</p>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <Counter
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              active={visible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Counter({
  value,
  suffix,
  label,
  active,
}: {
  value: number;
  suffix: string;
  label: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    const duration = 900;
    let frame = 0;

    const tick = (now: number) => {
      setCount(Math.round(value * Math.min((now - start) / duration, 1)));
      if (now - start < duration) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, value]);

  return (
    <div>
      <strong className="block text-4xl font-semibold text-hero md:text-6xl">
        {count}
        {suffix}
      </strong>
      <span className="mt-2 block text-sm text-hero-muted">{label}</span>
    </div>
  );
}

export default Index;
