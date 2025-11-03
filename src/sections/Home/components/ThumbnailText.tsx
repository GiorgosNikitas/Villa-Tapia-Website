import { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { BookingRating } from './BookingRating';

const ThumbnailText = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0); // trigger when slightly scrolled
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`
        absolute inset-0 z-10
        flex flex-col md:flex-row
        items-center justify-center
        px-8 md:px-16 lg:px-24
        text-primary-foreground text-center
        gap-12 md:gap-24
        transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
        ${isScrolled ? '-translate-y-10 md:-translate-y-16' : 'translate-y-0'}
      `}
    >
      {/* Left Column */}
      <div className="flex-1 flex flex-col items-center text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
        <MapPin className="w-5 h-5 mb-2" />
        <div className="flex flex-col text-lg font-light tracking-wide leading-tight">
          <span>Methoni,</span>
          <span>Messinia,</span>
          <span>Greece</span>
        </div>
      </div>

      {/* Center Column */}
      <div className="flex-1 flex flex-col items-center text-center gap-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
        <h1
          className="
            text-5xl md:text-7xl lg:text-8xl
            font-serif font-light tracking-tight leading-none
          "
        >
          Villa Tapia
        </h1>
        <p
          className="
            text-base md:text-lg font-light tracking-[0.08em] uppercase text-white/80
          "
        >
          A Mediterranean Retreat
        </p>
      </div>

      {/* Right Column */}
      <div className="flex-1 flex flex-col items-center text-center gap-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
        <p className="text-lg font-light tracking-wide">Established 2007</p>
      </div>

      {/* Rating */}
      <BookingRating />
    </div>
  );
};

export default ThumbnailText;
