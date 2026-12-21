import { useState } from 'react';
import { Gem } from 'lucide-react';

interface JewelleryImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  imageScale?: string;
  loading?: 'lazy' | 'eager';
}

export function JewelleryImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = '50% 50%',
  imageScale = '',
  loading = 'lazy',
}: JewelleryImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F4EFE4] via-[#EEE4D0] to-[#E0D2B8] p-6 text-center text-[#8F6D2C]"
        role="img"
        aria-label={alt}
      >
        <Gem className="mb-2 h-7 w-7 stroke-[1.25] opacity-80" />
        <span className="font-serif text-base font-medium text-[#141311]/80 line-clamp-2">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F4EFE4]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`${className} ${imageScale} transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
