import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

// Import flag images (so Vite/Webpack includes them in the bundle)
import ukFlag from '@/assets/flags/uk.png';
import grFlag from '@/assets/flags/gr.png';
import deFlag from '@/assets/flags/de.png';

type Language = 'en' | 'el' | 'de';

const languages: Record<Language, { label: string; flag: string }> = {
  en: { label: 'English', flag: ukFlag },
  el: { label: 'Greek', flag: grFlag },
  de: { label: 'German', flag: deFlag },
};

const LanguageSelector = () => {
  const [selected, setSelected] = useState<Language>('en');

  return (
    <div className="relative bg-card/70 backdrop-blur-md rounded-full p-2 shadow-md">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          {/* Round glassy button */}
          <button
            className="
              relative z-10 flex items-center justify-center
              w-9 h-9 rounded-full
              hover:bg-accent/80 hover:text-accent-foreground
              transition-all
            "
            aria-label="Select language"
          >
            <img
              src={languages[selected].flag}
              alt={languages[selected].label}
              className="w-5 h-5 rounded-full object-cover"
            />
          </button>
        </DropdownMenuTrigger>

        {/* Dropdown content */}
        <DropdownMenuContent
          align="end"
          sideOffset={8}
          className="
            bg-card/80 backdrop-blur-md border border-border
            rounded-lg shadow-lg p-1 w-[9rem]
          "
        >
          {Object.entries(languages).map(([code, { label, flag }]) => (
            <DropdownMenuItem
              key={code}
              onClick={() => setSelected(code as Language)}
              className={`
                flex items-center gap-2 px-3 py-2 rounded-md cursor-pointer font-medium
                transition-colors duration-150
                ${
                  selected === code
                    ? 'bg-primary/90 text-primary-foreground'
                    : 'text-foreground hover:bg-accent/70 hover:text-accent-foreground'
                }
              `}
            >
              <img src={flag} alt={label} className="w-5 h-5 rounded-full object-cover" />
              <span>{label}</span>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default LanguageSelector;
