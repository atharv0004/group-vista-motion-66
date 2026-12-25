import enviroHero from '@/assets/economic-enviro.jpg';
import { DivisionPage } from '@/components/DivisionPage';
import { enviroDivision } from '@/data/divisions';
import { usePageMeta } from '@/hooks/use-page-meta';

const EnviroVideoSection = () => (
  <section className="section bg-primary text-white">
    <div className="site-container">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gold">
          See Us In Action
        </span>
        <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
          Economic Enviro Solutions in Motion
        </h2>
        <p className="mt-4 leading-7 text-white/80">
          Take a closer look at our compliant waste management, certified destruction, and
          eco-friendly recycling operations across India.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-4xl">
        <div className="relative overflow-hidden rounded-2xl bg-black shadow-2xl ring-2 ring-gold/60">
          <video
            src="/videos/enviro-showcase.mp4"
            poster={enviroHero}
            controls
            playsInline
            preload="metadata"
            className="aspect-video w-full object-contain bg-black"
          >
            Your browser does not support HTML5 video playback.
          </video>
        </div>
      </div>
    </div>
  </section>
);

const EnviroHome = () => {
  usePageMeta({
    title: enviroDivision.metaTitle,
    description: enviroDivision.metaDescription,
  });

  return (
    <DivisionPage
      title={enviroDivision.title}
      subtitle={enviroDivision.subtitle}
      description={enviroDivision.description}
      mission={enviroDivision.mission}
      heroImage={enviroHero}
      features={enviroDivision.features}
      services={enviroDivision.services}
      clients={enviroDivision.clients}
      extraSection={<EnviroVideoSection />}
    />
  );
};

export default EnviroHome;
