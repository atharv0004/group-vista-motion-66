import enterprisesHero from '@/assets/economic-enterprises.jpg';
import { DivisionPage } from '@/components/DivisionPage';
import { enterprisesDivision } from '@/data/divisions';
import { usePageMeta } from '@/hooks/use-page-meta';

const EnterprisesHome = () => {
  usePageMeta({
    title: enterprisesDivision.metaTitle,
    description: enterprisesDivision.metaDescription,
  });

  return (
    <DivisionPage
      title={enterprisesDivision.title}
      subtitle={enterprisesDivision.subtitle}
      description={enterprisesDivision.description}
      mission={enterprisesDivision.mission}
      heroImage={enterprisesHero}
      features={enterprisesDivision.features}
      services={enterprisesDivision.services}
      clients={enterprisesDivision.clients}
    />
  );
};

export default EnterprisesHome;
