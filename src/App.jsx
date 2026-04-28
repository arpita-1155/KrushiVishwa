import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solution from "./components/Solution";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans bg-white">
      <Navbar />
      <Hero />
      <Solution />
      <Footer />
    </div>
  );
}
