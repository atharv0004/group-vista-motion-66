import logisticsHero from '@/assets/economic-logistics.jpg';
import { DivisionPage } from '@/components/DivisionPage';
import AchievementsSection from '@/components/AchievementsSection';
import { logisticsDivision } from '@/data/divisions';
import { usePageMeta } from '@/hooks/use-page-meta';

const LogisticsHome = () => {
  usePageMeta({
    title: logisticsDivision.metaTitle,
    description: logisticsDivision.metaDescription,
  });

  return (
    <DivisionPage
      title={logisticsDivision.title}
      subtitle={logisticsDivision.subtitle}
      description={logisticsDivision.description}
      mission={logisticsDivision.mission}
      heroImage={logisticsHero}
      features={logisticsDivision.features}
      services={logisticsDivision.services}
      clients={logisticsDivision.clients}
      extraSection={<AchievementsSection />}
    />
  );
};

export default LogisticsHome;
