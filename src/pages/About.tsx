import { Eye, Globe, Heart, Target, Users } from 'lucide-react';
import image from '@/assets/economic-enterprises.jpg';
import sainathTatewarImg from '@/assets/founders/sainath-tatewar.jpg';
import pramodKadamImg from '@/assets/founders/pramod-kadam.jpg';
import { ContactBand, PageIntro } from '@/components/SiteShell';
import IndiaMap from '@/components/IndiaMap';
import { usePageMeta } from '@/hooks/use-page-meta';

interface CoFounder {
  id: number;
  name: string;
  position: string;
  image: string;
  education: string;
  expertise: string;
}

const coFounders: CoFounder[] = [
  {
    id: 1,
    name: 'Mr Sainath Tatewar',
    position: 'Founder & Director - Economic Group',
    image: sainathTatewarImg,
    education: 'PGDBA - Supply Chain & Operations.',
    expertise: '25+ years of experience in Supply Chain & Business strategy.',
  },
  {
    id: 2,
    name: 'Mr Pramod Kadam',
    position: 'Founder & Director - Economic Group',
    image: pramodKadamImg,
    education: 'ICWA',
    expertise: '30+ years of experience in Finance, Business strategy and Control.',
  },
];

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description:
      'We strive for excellence in everything we do, delivering superior quality and exceeding expectations.',
  },
  {
    icon: Heart,
    title: 'Integrity',
    description:
      'Honesty and transparency guide our relationships with clients, partners, and team members.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description:
      'We believe in the power of teamwork and building strong partnerships for mutual success.',
  },
  {
    icon: Globe,
    title: 'Innovation',
    description:
      'Continuous improvement and innovative solutions drive our approach to solving complex challenges.',
  },
];

const About = () => {
  usePageMeta({
    title: 'About Us | Economic Group',
    description:
      'Pioneering business solutions across Logistics, Enterprises, and Environmental sectors for over 25 years.',
  });

  return (
    <PageIntro
      eyebrow="About Us"
      title="ABOUT ECONOMIC GROUP"
      description="Pioneering business solutions across Logistics, Enterprises, and Environmental sectors for over 25 years."
      image={image}
    >
      {/* Mission & Vision */}
      <section className="section">
        <div className="site-container">
          <div className="grid gap-px border border-border bg-border lg:grid-cols-2">
            <article className="bg-background p-8 md:p-12">
              <Target className="text-gold" size={32} strokeWidth={1.6} />
              <h2 className="mt-6 text-3xl font-semibold text-foreground">Our Mission</h2>
              <p className="mt-4 leading-8 text-muted-foreground">
                To empower businesses Pan-India through innovative logistics solutions, strategic
                enterprise development, and sustainable waste management practices. We are committed to
                delivering excellence while fostering long-term partnerships that drive mutual growth
                and success.
              </p>
            </article>

            <article className="bg-background p-8 md:p-12">
              <Eye className="text-gold" size={32} strokeWidth={1.6} />
              <h2 className="mt-6 text-3xl font-semibold text-foreground">Our Vision</h2>
              <p className="mt-4 leading-8 text-muted-foreground">
                To be the Pan India leader in integrated business solutions, recognized for our
                innovation, sustainability, and unwavering commitment to client success. We envision
                a future where businesses thrive through efficient logistics, strategic growth, and
                environmental responsibility.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Meet Our Founders */}
      <section className="section bg-muted">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Leadership</p>
            <h2 className="mt-5 text-3xl font-semibold text-foreground md:text-4xl">
              Meet Our Founders
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Visionary leaders driving Economic Group&apos;s mission to transform Pan India business
              solutions.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {coFounders.map((founder) => (
              <article key={founder.id} className="solution-card grid sm:grid-cols-[200px_1fr]">
                <div className="h-72 sm:h-full overflow-hidden bg-muted">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6 md:p-8 flex flex-col justify-center">
                  <h3 className="text-2xl font-semibold text-foreground">{founder.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-gold">
                    {founder.position}
                  </p>
                  <div className="mt-5 space-y-4 text-sm">
                    <div>
                      <strong className="block text-xs font-bold uppercase tracking-wider text-primary">
                        Education
                      </strong>
                      <p className="mt-1 text-muted-foreground">{founder.education}</p>
                    </div>
                    <div>
                      <strong className="block text-xs font-bold uppercase tracking-wider text-primary">
                        Expertise
                      </strong>
                      <p className="mt-1 text-muted-foreground">{founder.expertise}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">What guides us</p>
            <h2 className="mt-5 text-3xl font-semibold text-foreground md:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              The principles that guide our work and define our character as an organization.
            </p>
          </div>

          <div className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <article key={value.title} className="bg-background p-7 md:p-8">
                  <Icon className="text-gold" size={28} strokeWidth={1.6} />
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Network Map Section */}
      <section className="section bg-muted relative z-0">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Pan-India Presence</p>
            <h2 className="mt-5 text-3xl font-semibold text-foreground md:text-4xl">Our Network</h2>
            <p className="mt-4 leading-7 text-muted-foreground">
              Strategically positioned across India to serve you better with our comprehensive
              logistics and business solutions.
            </p>
          </div>

          <div className="mt-10 overflow-hidden border border-border bg-background relative z-0">
            <div className="bg-primary px-6 py-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-hero">
                Pan-India Presence
              </h3>
            </div>
            <div className="p-3 sm:p-6 relative z-0">
              <IndiaMap />
            </div>
          </div>
        </div>
      </section>

      <ContactBand />
    </PageIntro>
  );
};

export default About;
