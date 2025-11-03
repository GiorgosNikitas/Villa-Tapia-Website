import { ArrowUpRight } from 'lucide-react';

export const BookingRating = () => {
  const bookingUrl = 'https://www.booking.com/hotel/gr/villa-tapia.html';

  return (
    <a
      href={bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="
        absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2
        flex items-center gap-2
        bg-[#003b95]/80 backdrop-blur-sm rounded-full
        px-2.5 py-1.5
        drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]
        text-white cursor-pointer
        transition-all duration-300 ease-out
        hover:scale-105 hover:bg-[#003b95]/90
        group
      "
    >
      <span className="text-sm font-medium tracking-wide">Booking.com</span>

      {/* Yellow chip */}
      <span
        className="
          relative flex items-center justify-center
          w-[68px] h-[24px]
          bg-[#ffb700] text-foreground font-semibold
          text-sm rounded-full overflow-hidden
          transition-all duration-300 ease-in-out
          group-hover:w-7 group-hover:h-7 group-hover:rounded-full
        "
      >
        {/* Rating text */}
        <span
          className="
            absolute inset-0 flex items-center justify-center
            transition-all duration-300 ease-in-out
            group-hover:opacity-0 group-hover:scale-75
          "
        >
          9.8 / 10
        </span>

        {/* Arrow icon */}
        <ArrowUpRight
          className="
            absolute opacity-0 scale-50 transition-all duration-300 ease-in-out
            group-hover:opacity-100 group-hover:scale-100 text-[#003b95]
          "
          size={16}
        />
      </span>
    </a>
  );
};
