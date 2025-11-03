'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const TOTAL_PHOTOS = 28;

export default function MyCarousel() {
  const [current, setCurrent] = useState(0);

  const photos = Array.from(
    { length: TOTAL_PHOTOS },
    (_, i) => `/carousel_photos/photo_${i + 1}.jpg`
  );

  return (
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
          // Update current index when slide changes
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
              className="
                basis-[85%] sm:basis-[70%] md:basis-[60%] lg:basis-[55%]
                pl-4
              "
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={src}
                  alt={`Villa Tapia ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[60vh] md:h-[80vh] object-cover rounded-xl transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Navigation Arrows */}
        <CarouselPrevious
          className="
            absolute left-3 top-1/2 -translate-y-1/2 z-10
            bg-background/40 hover:bg-background/70
            text-foreground/90 rounded-full backdrop-blur-md
          "
        >
          <Button variant="ghost" size="icon">
            ←
          </Button>
        </CarouselPrevious>

        <CarouselNext
          className="
            absolute right-3 top-1/2 -translate-y-1/2 z-10
            bg-background/40 hover:bg-background/70
            text-foreground/90 rounded-full backdrop-blur-md
          "
        >
          <Button variant="ghost" size="icon">
            →
          </Button>
        </CarouselNext>
      </Carousel>

      {/* Global Pagination Chip */}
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
  );
}
