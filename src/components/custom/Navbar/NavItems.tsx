import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { useActiveSection } from '@/lib/hooks/useActiveSection';

const NavItems = ({ sections }: { sections: string[] }) => {
  const active = useActiveSection(sections);

  // Smooth scroll handler
  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <NavigationMenu className="relative bg-card/70 backdrop-blur-md rounded-full p-2 shadow-md">
      <NavigationMenuList className="flex gap-2 relative">
        {sections.map((item) => (
          <NavigationMenuItem key={item}>
            <button
              onClick={() => handleScroll(item)}
              className={`relative z-10 px-4 py-2 rounded-full font-medium transition-all duration-200 ${
                active === item
                  ? 'text-primary-foreground bg-primary/90'
                  : 'text-foreground hover:text-primary'
              }`}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </button>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
};

export default NavItems;
