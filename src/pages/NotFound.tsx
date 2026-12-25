import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/use-page-meta';

const NotFound = () => {
  usePageMeta({
    title: 'Page Not Found | Economic Group',
    description: 'The requested page could not be found on Economic Group.',
  });

  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-background px-4 pt-[5.5rem]">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="button-primary">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
