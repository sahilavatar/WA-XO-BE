import { useState } from 'react';
import { Target } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#1E1413] text-[#FAF9F7] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Target className="w-8 h-8 text-[#FBECC5] mb-2" aria-hidden="true" />
        <p className="font-display text-lg font-semibold tracking-tight">
          {fallbackTitle || 'WA-XO-BE Archers'}
        </p>
        <p className="text-xs text-[#C8BEB8] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
