import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { ContactBand, PageIntro } from "./site-shell";

export type PageSection = { title: string; text: string; bullets?: string[] };
export type TeamMember = { name: string; role: string; bio: string };

export function InteriorPage({ eyebrow, title, description, image, sections, team }: { eyebrow: string; title: string; description: string; image: string; sections: PageSection[]; team?: TeamMember[] }) {
  return <PageIntro eyebrow={eyebrow} title={title} description={description} image={image}>
    <section className="section"><div className="site-container"><div className="grid gap-px border border-border bg-border md:grid-cols-2">{sections.map((section, index) => <article key={section.title} className="bg-background p-8 md:p-12"><span className="step-number">{String(index + 1).padStart(2, "0")}</span><h2 className="mt-8 text-2xl font-semibold text-foreground">{section.title}</h2><p className="mt-4 leading-7 text-muted-foreground">{section.text}</p>{section.bullets && <ul className="mt-6 space-y-3">{section.bullets.map((bullet) => <li key={bullet} className="flex gap-3 text-sm text-muted-foreground"><Check size={17} className="mt-0.5 shrink-0 text-gold" />{bullet}</li>)}</ul>}</article>)}</div>{team && team.length > 0 && <div className="mt-px border border-border bg-background p-8 md:p-12"><h2 className="text-2xl font-semibold text-foreground">Core Team</h2><div className="mt-8 grid gap-8 md:grid-cols-2">{team.map((member) => <article key={member.name} className="border-l-2 border-gold pl-5"><h3 className="text-lg font-semibold text-foreground">{member.name}</h3><p className="mt-1 text-xs font-bold uppercase tracking-wider text-gold">{member.role}</p><p className="mt-3 text-sm leading-7 text-muted-foreground">{member.bio}</p></article>)}</div></div>}<div className="mt-10"><Link to="/contact" className="button-primary">Discuss Your Requirements <ArrowRight size={17} /></Link></div></div></section><ContactBand />
  </PageIntro>;
}