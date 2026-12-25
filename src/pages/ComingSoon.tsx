import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';

interface ComingSoonProps {
  title: string;
  description: string;
}

const ComingSoon = ({ title, description }: ComingSoonProps) => {
  usePageMeta({
    title: `${title} | Economic Group`,
    description,
  });

  return (
    <div className="min-h-screen pt-[5.5rem] flex items-center justify-center bg-[#FFFFFF] px-4">
      <div className="max-w-xl text-center py-20">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#0A4A22] bg-[#0A4A22]/10 px-3 py-1 rounded-sm mb-4">
          Coming Soon
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{title}</h1>
        <p className="text-lg text-gray-600 mb-8">{description}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact">
            <Button className="bg-[#0A4A22] hover:bg-[#083B1B] text-white px-6 py-5 rounded-sm w-full sm:w-auto">
              Get a Consultation
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link to="/">
            <Button variant="outline" className="px-6 py-5 rounded-sm w-full sm:w-auto">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
