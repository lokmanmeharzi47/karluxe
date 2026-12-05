'use client';

import React from 'react';
import { ImageKitProvider } from '@imagekit/next';

interface ImageKitProviderWrapperProps {
  children: React.ReactNode;
}

export const ImageKitProviderWrapper: React.FC<ImageKitProviderWrapperProps> = ({
  children,
}) => {
  const urlEndpoint =
    process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT || 'https://ik.imagekit.io/e555n7nqt';

  return (
    <ImageKitProvider urlEndpoint={urlEndpoint}>
      {children}
    </ImageKitProvider>
  );
};
