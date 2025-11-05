'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import { IMAGE_BASE_URL } from '@/globals';
import { useState } from 'react';
import FullscreenCarousel from './FullscreenCarousel';

const TOTAL_PHOTOS = 28;

export default function MyCarousel() {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const [loadedImages, setLoadedImages] = useState<boolean[]>(Array(TOTAL_PHOTOS).fill(false));

  const photos = Array.from(
    { length: TOTAL_PHOTOS },
    (_, i) => `${IMAGE_BASE_URL}/carousel_photos/photo_${i + 1}.jpg`
  );

  const handleImageLoad = (index: number) => {
    setLoadedImages((prev) => {
      const updated = [...prev];
      updated[index] = true;
      return updated;
    });
  };

  return (
    <>
      <div className="relative w-full overflow-hidden rounded-2xl">
        <Carousel
          opts={{
            align: 'center',
            loop: true,
            slidesToScroll: 1,
            skipSnaps: false,
          }}
          setApi={(api) => {
            if (!api) return;
            api.on('select', () => {
              setCurrent(api.selectedScrollSnap());
            });
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {photos.map((src, index) => (
              <CarouselItem
                key={index}
                className="basis-[85%] sm:basis-[70%] md:basis-[60%] lg:basis-[55%] pl-4"
              >
                <div
                  className="relative overflow-hidden rounded-xl cursor-pointer"
                  onClick={() => {
                    setCurrent(index);
                    setOpen(true);
                  }}
                >
                  {/* Skeleton Placeholder */}
                  {!loadedImages[index] && (
                    <Skeleton className="absolute inset-0 w-full h-full rounded-xl" />
                  )}

                  {/* Image */}
                  <img
                    src={src}
                    alt={`Villa Tapia ${index + 1}`}
                    loading="lazy"
                    decoding="async"
                    onLoad={() => handleImageLoad(index)}
                    className={`w-full h-[60vh] md:h-[80vh] object-cover rounded-xl transition-all duration-500 ${
                      loadedImages[index] ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Navigation Arrows */}
          <CarouselPrevious
            variant="default"
            size="default"
            className="absolute left-3 top-1/2 -translate-y-1/2"
          />
          <CarouselNext
            variant="default"
            size="default"
            className="absolute right-3 top-1/2 -translate-y-1/2"
          />
        </Carousel>

        {/* Pagination Chip */}
        <div
          className="
          absolute bottom-4 left-1/2 -translate-x-1/2 z-20
          bg-background/70 backdrop-blur-md
          text-foreground text-sm font-medium
          px-4 py-1 rounded-full shadow-md
        "
        >
          {current + 1} of {TOTAL_PHOTOS}
        </div>
      </div>

      {/* Fullscreen Dialog */}
      <FullscreenCarousel
        photos={photos}
        current={current}
        open={open}
        setOpen={setOpen}
        setCurrent={setCurrent}
      />
    </>
  );
}
