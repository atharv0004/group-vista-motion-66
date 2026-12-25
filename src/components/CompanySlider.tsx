import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Client {
  name: string;
  logo: string;
}

interface CompanySliderProps {
  clients: Client[];
}

const getFallbackImage = (companyName: string) => {
  const initials = companyName
    .split(' ')
    .filter(Boolean)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="120" viewBox="0 0 200 120"><rect width="200" height="120" rx="4" fill="#134e31"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="36" font-weight="700">${initials}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

const CompanySlider = ({ clients }: CompanySliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const itemsPerPage = 4;
  const pageCount = Math.max(1, Math.ceil(clients.length / itemsPerPage));

  useEffect(() => {
    if (pageCount <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % pageCount);
    }, 4000);

    return () => clearInterval(timer);
  }, [pageCount]);

  const visibleClients = clients.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage
  );

  const handleImageError = (clientLogo: string) => {
    setImageErrors((prev) => ({ ...prev, [clientLogo]: true }));
  };

  return (
    <div className="relative overflow-hidden">
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4"
      >
        {visibleClients.map((client) => (
          <div
            key={`${currentIndex}-${client.name}`}
            className="flex flex-col items-center justify-between bg-background p-6 text-center"
          >
            <div className="mb-4 flex min-h-[110px] w-full items-center justify-center rounded-sm bg-white p-4">
              <img
                src={
                  !client.logo || imageErrors[client.logo]
                    ? getFallbackImage(client.name)
                    : client.logo
                }
                alt={client.name}
                loading="lazy"
                className="max-h-[90px] w-full max-w-[180px] object-contain"
                onError={() => client.logo && handleImageError(client.logo)}
              />
            </div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-foreground">
              {client.name}
            </h3>
          </div>
        ))}
      </motion.div>

      {pageCount > 1 && (
        <div
          className="mt-8 flex justify-center gap-2.5"
          role="tablist"
          aria-label="Client logos pagination"
        >
          {Array.from({ length: pageCount }).map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show clients page ${index + 1} of ${pageCount}`}
              aria-current={index === currentIndex ? 'true' : undefined}
              className={`h-2.5 transition-all ${
                index === currentIndex ? 'w-8 bg-primary' : 'w-2.5 bg-border hover:bg-gold'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CompanySlider;
