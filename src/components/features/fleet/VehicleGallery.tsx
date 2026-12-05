'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Maximize2 } from 'lucide-react';
import { CarImage } from '@/components/ui/CarImage';

const LuxuryModal = dynamic(() =>
  import('@/components/ui/LuxuryModal').then((m) => m.LuxuryModal)
);

interface VehicleGalleryProps {
  images: { id: string; url: string; is_primary?: boolean }[];
  featuredImage: string;
  title: string;
}

export const VehicleGallery: React.FC<VehicleGalleryProps> = ({
  images,
  featuredImage,
  title,
}) => {
  const allImages = Array.from(new Set([featuredImage, ...images.map((i) => i.url)].filter(Boolean)));
  const [selectedImage, setSelectedImage] = useState(allImages[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* Main 3:2 Image Banner — preserves full vehicle proportions across all mobile & desktop widths */}
      <div className="relative aspect-[3/2] w-full rounded-2xl sm:rounded-3xl overflow-hidden glass-panel border border-[rgba(212,175,55,0.3)] bg-[#070707] group">
        <CarImage
          src={selectedImage}
          alt={title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 66vw"
          className="object-cover object-center transition-all duration-500"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Agrandir la photo"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-11 h-11 rounded-full glass-panel flex items-center justify-center text-white hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors cursor-pointer z-10"
        >
          <Maximize2 className="w-5 h-5" />
        </button>
      </div>

      {/* Thumbnails Row */}
      {allImages.length > 1 && (
        <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-1">
          {allImages.map((imgUrl, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setSelectedImage(imgUrl)}
              className={`relative w-20 h-14 sm:w-24 sm:h-16 rounded-xl sm:rounded-2xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                selectedImage === imgUrl
                  ? 'border-[#D4AF37]'
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <CarImage
                src={imgUrl}
                alt={`${title} ${index + 1}`}
                fill
                sizes="96px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <LuxuryModal
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          maxWidth="full"
          title={title}
        >
          <div className="relative max-h-[80vh] flex items-center justify-center bg-black rounded-2xl overflow-hidden">
            <CarImage
              src={selectedImage}
              alt={title}
              width={1536}
              height={1024}
              sizes="90vw"
              className="max-h-[75vh] w-auto object-contain mx-auto"
            />
          </div>
        </LuxuryModal>
      )}
    </div>
  );
};
