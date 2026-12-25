import ach1 from '@/assets/Achievements/Ach1.jpg';
import ach2 from '@/assets/Achievements/Ach2.jpg';
import ach3 from '@/assets/Achievements/Ach3.jpg';
import ach4 from '@/assets/Achievements/Ach4.jpg';

interface Achievement {
  id: number;
  title: string;
  image: string;
  year: string;
}

const achievements: Achievement[] = [
  {
    id: 1,
    title: 'FLYJAC Partnership Excellence Award',
    image: ach1,
    year: '2023',
  },
  {
    id: 2,
    title: 'Certificate of Appreciation',
    image: ach2,
    year: '2023',
  },
  {
    id: 3,
    title: 'Excellence in Service Award',
    image: ach3,
    year: '2022',
  },
  {
    id: 4,
    title: 'Industry Leadership Recognition',
    image: ach4,
    year: '2022',
  },
];

const AchievementsSection = () => {
  return (
    <section className="section bg-muted">
      <div className="site-container">
        <div className="max-w-3xl">
          <p className="eyebrow text-gold">Milestones &amp; Recognition</p>
          <h2 className="mt-5 text-3xl font-semibold text-foreground md:text-4xl">
            Our Achievements
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            Celebrating our milestones, awards, and recognition that showcase our commitment to
            excellence in logistics and supply chain solutions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement) => (
            <article key={achievement.id} className="solution-card group">
              <div className="relative h-52 overflow-hidden bg-background">
                <img
                  src={achievement.image}
                  alt={achievement.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 bg-primary px-3 py-1 text-xs font-bold text-gold">
                  {achievement.year}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold text-foreground">{achievement.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
