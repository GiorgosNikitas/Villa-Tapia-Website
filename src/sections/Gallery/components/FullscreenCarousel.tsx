import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Dialog, DialogContent } from '@/components/ui/dialog';

interface FullscreenCarouselProps {
  photos: string[];
  current: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  setCurrent: (index: number) => void;
}

const FullscreenCarousel = ({
  photos,
  current,
  open,
  setOpen,
  setCurrent,
}: FullscreenCarouselProps) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="!max-w-none h-[fit-content] w-[fit-content] bg-transparent p-0 border-none flex justify-center items-center">
        {/* Centered carousel */}
        <Carousel
          opts={{
            align: 'center',
            loop: true,
          }}
          setApi={(api) => {
            if (!api) return;
            api.scrollTo(current);
            api.on('select', () => setCurrent(api.selectedScrollSnap()));
          }}
          className="w-full"
        >
          <CarouselContent>
            {photos.map((src, index) => (
              <CarouselItem key={index}>
                <img
                  src={src}
                  alt={`Villa Tapia ${index + 1}`}
                  className="
                      object-contain basis-1 h-[90vh] w-[auto]
                      transition-transform duration-300
                    "
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious variant={'default'} />
          <CarouselNext variant={'default'} />
        </Carousel>
      </DialogContent>
    </Dialog>
  );
};

export default FullscreenCarousel;
