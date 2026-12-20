import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import MenuShowcase from './components/MenuShowcase';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import QuoteForm from './components/QuoteForm';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <MenuShowcase />
        <WhyChooseUs />
        <Gallery />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}