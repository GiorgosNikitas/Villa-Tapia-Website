import { useEffect, useState } from 'react';
import MyCarousel from './components/Carousel';

const Gallery = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      id="gallery"
      className={`
        relative z-10
        w-full flex flex-col items-center justify-center
        py-5 px-4 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
        ${
          isScrolled
            ? 'mt-[-3rem] rounded-t-[2rem] shadow-2xl bg-background backdrop-blur-none'
            : 'mt-0 rounded-none shadow-none bg-background'
        }
      `}
    >
      <h2 className="text-4xl font-serif font-light tracking-tight leading-none mb-5">Gallery</h2>
      <MyCarousel />
    </section>
  );
};

export default Gallery;
