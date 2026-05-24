import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";

function App() {
  return (
    <div className="bg-[#09090B] text-white overflow-hidden">
      <Navbar />
      <Hero />
      <About />
    </div>
  );
}

export default App;