import './App.css';
import Navbar from './components/custom/Navbar/Navbar';
import Footer from './sections/Footer/Footer';
import Gallery from './sections/Gallery/Gallery';
import Home from './sections/Home/Home';
import Information from './sections/Information/Information';
import Location from './sections/Location/Location';

function App() {
  const sections = ['home', 'gallery', 'information', 'location', 'booking', 'contact'];

  return (
    <div>
      <Navbar sections={sections} />

      <Home />

      <Gallery />

      <Information />

      <Location />

      {/* Other sections (demo placeholders) */}
      {sections.slice(4).map((s) => (
        <section
          id={s}
          key={s}
          className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200"
        >
          <h2 className="text-4xl font-semibold text-gray-800 capitalize">{s} Section</h2>
        </section>
      ))}

      <Footer />
    </div>
  );
}

export default App;
