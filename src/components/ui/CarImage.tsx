'use client';

import React from 'react';
import NextImage, { ImageProps as NextImageProps } from 'next/image';
import { Image as ImageKitImage } from '@imagekit/next';

type CarImageProps = Omit<NextImageProps, 'src'> & {
  src: string;
};

const BUNDLED_FLEET_RE =
  /^https:\/\/sspqegfafhdzcxaggbei\.supabase\.co\/storage\/v1\/object\/public\/vehicle-images\/(fleet\/[a-z0-9-]+\.webp)(?:\?.*)?$/i;

/**
 * - ImageKit URLs (`ik.imagekit.io`): served via ImageKit's responsive CDN loader.
 * - Bundled KarLuxe fleet images (`vehicle-images/fleet/<slug>.webp`): served from local `/fleet/<slug>.webp`
 *   so Next.js generates responsive AVIF/WebP srcsets directly from disk with zero upstream latency or NAT64 block.
 * - Other external Supabase/Unsplash URLs: served unoptimized when on Supabase Storage (already WebP) or via NextImage.
 */
export const CarImage: React.FC<CarImageProps> = ({ src, alt, ...rest }) => {
  const safeSrc = src || '/images/placeholder.webp';

  if (safeSrc.includes('ik.imagekit.io')) {
    return (
      <ImageKitImage
        src={safeSrc}
        alt={alt}
        {...(rest as Omit<React.ComponentProps<typeof ImageKitImage>, 'src' | 'alt'>)}
      />
    );
  }

  const bundledMatch = safeSrc.match(BUNDLED_FLEET_RE);
  if (bundledMatch) {
    return <NextImage src={`/${bundledMatch[1]}`} alt={alt} {...rest} />;
  }

  if (safeSrc.includes('.supabase.co/')) {
    return <NextImage src={safeSrc} alt={alt} unoptimized {...rest} />;
  }

  return <NextImage src={safeSrc} alt={alt} {...rest} />;
};
