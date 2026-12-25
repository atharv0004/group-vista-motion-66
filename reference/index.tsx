import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Boxes, Building2, Check, Factory, Leaf, Recycle, Route as RouteIcon, Ship, Users, Warehouse } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import heroImage from "../assets/economic-hero.jpg";
import logisticsImage from "../assets/economic-logistics.jpg";
import enterprisesImage from "../assets/economic-enterprises.jpg";
import enviroImage from "../assets/economic-enviro.jpg";
import { ContactBand } from "../components/site-shell";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Economic Group | Logistics & Environmental Solutions India" },
      { name: "description", content: "Integrated Pan-India logistics, warehousing, manpower and environmental solutions from Economic Group." },
      { property: "og:title", content: "Economic Group | Building Tomorrow's Economy Today" },
      { property: "og:description", content: "Integrated logistics, enterprise and environmental solutions across India." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "Economic Group", alternateName: "Economic Enviro Solutions Pvt. Ltd.", url: "/", address: { "@type": "PostalAddress", streetAddress: "A-104, Steel Chambers, Plot No 514, KWC Road, Kalamboli", addressLocality: "Navi Mumbai", postalCode: "410218", addressCountry: "IN" }, telephone: ["+91 9321809438", "+91 7666931808"], email: "sainaath@economic-logistics.in" }) }],
  }),
  component: HomePage,
});

const divisions = [
  { title: "Economic Logistics", subtitle: "Integrated Transport & Logistics Solutions Across India", image: logisticsImage, icon: RouteIcon, to: "/logistics" as const, items: ["Pan-India FTL / PTL", "Road, air & sea freight", "Warehousing solutions"] },
  { title: "Economic Enterprises", subtitle: "One Stop Solution For All Manpower & Operational Needs", image: enterprisesImage, icon: Users, to: "/enterprises" as const, items: ["Manpower solutions", "Commodity trading", "Work contract services"] },
  { title: "Economic Enviro Solutions", subtitle: "Sustainable Environmental Solutions for a Greener Future", image: enviroImage, icon: Recycle, to: "/enviro-solutions" as const, items: ["Waste management", "Eco-friendly recycling", "Regulatory compliance"] },
];

function HomePage() {
  return <main>
    <section className="home-hero">
      <img src={heroImage} alt="Modern Indian logistics network connecting road, warehouse and port operations" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1088} fetchPriority="high" />
      <div className="absolute inset-0 bg-hero-shade" />
      <div className="site-container relative z-10 flex min-h-[calc(100vh-5.5rem)] items-end pb-16 pt-24 md:items-center md:pb-24">
        <div className="max-w-4xl">
          <p className="eyebrow text-gold">Integrated business solutions · Pan India</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.03] text-hero md:text-7xl lg:text-8xl">Building Tomorrow’s<br />Economy Today</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-hero-muted md:text-xl">Integrated logistics, enterprise and environmental solutions built to move businesses forward—reliably, responsibly and across India.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link to="/logistics" className="button-gold">Explore Our Solutions <ArrowRight size={18} /></Link><Link to="/contact" className="button-outline-light">Talk to Our Team</Link></div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-hero/20 pt-5 text-xs font-semibold text-hero-muted"><span>Pan-India Operations</span><span>25+ Years of Experience</span><span>26+ States Served</span></div>
        </div>
      </div>
    </section>

    <section className="section overflow-hidden"><div className="site-container grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
      <div><p className="eyebrow text-gold">One trusted partner</p><h2 className="mt-5 text-4xl font-semibold leading-tight md:text-5xl">Integrated solutions.<br />Designed around your business.</h2><p className="mt-6 max-w-xl leading-8 text-muted-foreground">Economic Group brings logistics, enterprise support and environmental services together through a practical, customer-focused approach. Every solution is shaped around your operational needs and delivered by experienced teams.</p><Link to="/about" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary">Discover Economic Group <ArrowRight size={17} /></Link></div>
      <div className="relative"><img src={logisticsImage} alt="Economic logistics operations at a modern distribution centre" className="aspect-[4/3] w-full object-cover" width={1200} height={912} loading="lazy" /><div className="absolute -bottom-6 left-4 grid grid-cols-2 bg-primary text-primary-foreground shadow-xl sm:left-[-2rem]"><div className="p-5 sm:p-7"><strong className="block text-3xl">26+</strong><span className="text-xs opacity-75">States Served</span></div><div className="border-l border-primary-foreground/20 p-5 sm:p-7"><strong className="block text-3xl">100+</strong><span className="text-xs opacity-75">Happy Clients</span></div></div></div>
    </div></section>

    <section className="section bg-muted"><div className="site-container"><div className="max-w-2xl"><p className="eyebrow text-gold">Our business divisions</p><h2 className="mt-5 text-4xl font-semibold md:text-5xl">Our Solutions</h2><p className="mt-5 leading-7 text-muted-foreground">Three specialist divisions. One commitment to reliable, integrated execution.</p></div><div className="mt-12 grid gap-6 lg:grid-cols-3">{divisions.map((division) => <article key={division.title} className="solution-card group"><div className="overflow-hidden"><img src={division.image} alt={division.title} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" width={1200} height={912} loading="lazy" /></div><div className="p-7"><division.icon className="text-gold" size={28} strokeWidth={1.6} /><h3 className="mt-6 text-2xl font-semibold text-primary">{division.title}</h3><p className="mt-3 min-h-14 text-sm leading-6 text-muted-foreground">{division.subtitle}</p><ul className="mt-6 space-y-3">{division.items.map(item => <li key={item} className="flex gap-3 text-sm"><Check size={16} className="mt-0.5 text-gold" />{item}</li>)}</ul><Link to={division.to} className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-primary">Explore {division.title.replace("Economic ", "")} <ArrowRight size={17} /></Link></div></article>)}</div></div></section>

    <Stats />

    <section className="section"><div className="site-container"><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow text-gold">Industries we serve</p><h2 className="mt-5 text-4xl font-semibold leading-tight">Operational expertise across essential sectors.</h2><p className="mt-5 leading-7 text-muted-foreground">Our connected capabilities support the movement, people and environmental responsibilities behind complex operations.</p></div><div className="grid grid-cols-2 gap-px bg-border border border-border md:grid-cols-3">{[[RouteIcon,"Logistics & Transportation"],[Factory,"Manufacturing"],[Building2,"Industrial Operations"],[Recycle,"Waste Management"],[Warehouse,"Warehousing"],[Boxes,"Corporate Operations"]].map(([Icon,label]) => { const I = Icon as typeof RouteIcon; return <div key={label as string} className="bg-background p-6 md:p-8"><I size={26} className="text-gold" strokeWidth={1.6}/><h3 className="mt-7 text-sm font-semibold">{label as string}</h3></div>})}</div></div></div></section>

    <section className="relative overflow-hidden bg-primary"><div className="site-container grid items-stretch lg:grid-cols-2"><div className="py-16 pr-0 md:py-24 lg:pr-16"><p className="eyebrow text-gold">Economic Enviro Solutions</p><h2 className="mt-5 text-4xl font-semibold leading-tight text-hero md:text-5xl">Driving Growth.<br />Protecting the Future.</h2><p className="mt-6 max-w-xl leading-8 text-hero-muted">Clean, efficient and compliant waste management for pharmaceutical, FMCG, cosmetics and personal care companies across India—supported by integrated logistics and trained operational teams.</p><div className="mt-8 grid gap-3 sm:grid-cols-2">{["Waste Management","Eco-Friendly Recycling","Environmental Compliance","Responsible Resource Management"].map(item => <p key={item} className="flex gap-3 text-sm text-hero-muted"><Leaf size={16} className="text-gold" />{item}</p>)}</div><Link to="/enviro-solutions" className="button-gold mt-10">Explore Environmental Solutions <ArrowRight size={18}/></Link></div><img src={enviroImage} alt="Responsible recycling operations at a modern facility" className="h-full min-h-96 w-full object-cover" width={1200} height={912} loading="lazy" /></div></section>

    <section className="section"><div className="site-container"><div className="max-w-2xl"><p className="eyebrow text-gold">How we work</p><h2 className="mt-5 text-4xl font-semibold">From requirement to reliable execution.</h2></div><div className="mt-12 grid gap-px border-y border-border bg-border md:grid-cols-4">{[["01","Understand","Understand the client’s operational requirements."],["02","Plan","Develop an efficient and customized solution."],["03","Execute","Deliver through experienced teams and operational capabilities."],["04","Optimize","Continuously improve efficiency, reliability and sustainability."]].map(([num,title,text]) => <article key={num} className="bg-background px-5 py-8 md:min-h-64"><span className="step-number">{num}</span><h3 className="mt-12 text-xl font-semibold">{title}</h3><p className="mt-4 text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div></div></section>
    <ContactBand />
  </main>;
}

function Stats() {
  const ref = useRef<HTMLElement>(null); const [visible, setVisible] = useState(false);
  useEffect(() => { const node = ref.current; if (!node) return; const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) setVisible(true); }, { threshold: .25 }); observer.observe(node); return () => observer.disconnect(); }, []);
  return <section ref={ref} className="bg-primary py-16 text-primary-foreground"><div className="site-container"><div className="mb-10"><p className="eyebrow text-gold">Why businesses choose Economic</p></div><div className="grid grid-cols-2 gap-8 md:grid-cols-4">{[[25,"+","Years of Excellence"],[100,"+","Happy Clients"],[26,"+","States Served"],[95,"%","Success Rate"]].map(([value,suffix,label]) => <Counter key={label} value={value as number} suffix={suffix as string} label={label as string} active={visible}/>)}</div></div></section>;
}

function Counter({ value, suffix, label, active }: { value: number; suffix: string; label: string; active: boolean }) {
  const [count, setCount] = useState(0); useEffect(() => { if (!active) return; const start = performance.now(); const duration = 900; let frame = 0; const tick = (now: number) => { setCount(Math.round(value * Math.min((now-start)/duration, 1))); if (now-start < duration) frame=requestAnimationFrame(tick); }; frame=requestAnimationFrame(tick); return () => cancelAnimationFrame(frame); }, [active,value]);
  return <div><strong className="block text-4xl font-semibold text-hero md:text-6xl">{count}{suffix}</strong><span className="mt-2 block text-sm text-hero-muted">{label}</span></div>;
}