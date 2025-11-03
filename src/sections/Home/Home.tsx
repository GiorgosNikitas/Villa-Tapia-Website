import ThumbnailImage from './components/ThumbnailImage';
import ThumbnailText from './components/ThumbnailText';

const Home = () => {
  return (
    <div className="relative w-full">
      <section id="home" className="relative h-screen w-full">
        <ThumbnailImage />
        <ThumbnailText />
      </section>
    </div>
  );
};

export default Home;
