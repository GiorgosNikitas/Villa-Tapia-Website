import LanguageSelector from './LanguageSelector';
import NavItems from './NavItems';

interface NavbarProps {
  sections: string[];
}

const Navbar = ({ sections }: NavbarProps) => {
  return (
    <header
      className="
        fixed top-0 left-0 w-full z-20
        bg-gradient-to-b from-black/30 via-black/10 to-transparent
        transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]
      "
    >
      <div className="mx-auto flex items-center justify-between px-[40px] py-3">
        <h1 className="font-serif font-light tracking-tight leading-none text-primary-foreground text-3xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
          Villa Tapia
        </h1>

        <div className="flex items-center gap-3">
          <NavItems sections={sections} />
          <LanguageSelector />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
