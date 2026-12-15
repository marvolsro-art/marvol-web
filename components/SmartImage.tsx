import React, { useState } from 'react';
import Image from 'next/image';
import { IMAGE_BLUR_PLACEHOLDERS, DEFAULT_BLUR_PLACEHOLDER } from '@/lib/imagePlaceholders';

export interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  quality?: number;
}

/**
 * Branded responsive photography component with:
 * - Immediate LQIP blur placeholder (zero blank/dark flash on Slow 4G)
 * - Subtle branded gradient + shimmer skeleton overlay while streaming
 * - Next.js Image optimization (WebP/AVIF + responsive sizing)
 * Must be placed inside a `relative` aspect-ratio container (e.g. `aspect-video`).
 */
export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = 'object-cover',
  sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw',
  priority = false,
  quality = 80,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const blurDataURL = IMAGE_BLUR_PLACEHOLDERS[src] || DEFAULT_BLUR_PLACEHOLDER;

  return (
    <>
      {/* Branded ambient fallback + animated shimmer skeleton visible until loaded */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-amber-950/40 transition-opacity duration-500 pointer-events-none ${
          isLoaded ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-amber-400/15 to-transparent animate-marvol-shimmer" />
        </div>
      </div>

      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        priority={priority}
        placeholder="blur"
        blurDataURL={blurDataURL}
        onLoad={() => setIsLoaded(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-90'
        }`}
      />
    </>
  );
};

export default SmartImage;
