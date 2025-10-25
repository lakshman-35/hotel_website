import './App.css';
import Navbar from './Navbar';
import Hero from './Hero/Hero';
import WhyChooseUs from './WhyChooseUs/WhyChooseUs';
import Reviews from './Reviews';
import About from './About/About';
import Community from './Community/Community';
import Footer from './Footer/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <WhyChooseUs />
      <Reviews />
      <Community />
      <Footer />
    </div>
  );
}

export default App;