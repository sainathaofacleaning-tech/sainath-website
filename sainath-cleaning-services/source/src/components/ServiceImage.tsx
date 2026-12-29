import { useState } from 'react';
import { Car, Blinds, Sofa } from 'lucide-react';

interface ServiceImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  serviceId?: string;
}

export function ServiceImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  serviceId,
}: ServiceImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const Icon =
      serviceId === 'car-interior-cleaning'
        ? Car
        : serviceId === 'roman-blind-cleaning' || serviceId === 'roller-blind-cleaning'
          ? Blinds
          : Sofa;

    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-navy-tint via-light-surface-container-low to-gold-tint/60 text-deep-navy p-6 text-center">
        <div className="w-12 h-12 rounded-md bg-deep-navy/10 text-deep-navy flex items-center justify-center">
          <Icon className="w-6 h-6" strokeWidth={1.75} aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="font-headline text-lg font-semibold text-deep-navy leading-tight">
            {title}
          </span>
          <span className="font-label text-xs text-light-on-surface-variant">
            Doorstep Ahmedabad Service
          </span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
}
