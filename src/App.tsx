import './App.css';
import Navbar from './components/custom/Navbar/Navbar';
import Gallery from './sections/Gallery/Gallery';
import Home from './sections/Home/Home';

function App() {
  const sections = ['home', 'gallery', 'information', 'location', 'booking', 'contact'];

  return (
    <div>
      <Navbar sections={sections} />

      <Home />

      <Gallery />

      {/* Other sections (demo placeholders) */}
      {sections.slice(2).map((s) => (
        <section
          id={s}
          key={s}
          className="h-screen flex items-center justify-center bg-gradient-to-b from-gray-100 to-gray-200"
        >
          <h2 className="text-4xl font-semibold text-gray-800 capitalize">{s} Section</h2>
        </section>
      ))}
    </div>
  );
}

export default App;
