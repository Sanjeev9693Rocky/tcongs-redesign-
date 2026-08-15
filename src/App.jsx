import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Pro from "./components/Pro";
import FAQ from "./components/FAQ.jsx";
import CTA from "./components/CTA.jsx";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MouseGlow from "./components/MouseGlow";
import ChatButton from "./components/ChatButton";
import Expertise from "./components/Expertise";
import VideoHero from "./components/VideoHero";




import "./App.css";

function App() {
  return (
    <div className="app">
      <MouseGlow />
      <Navbar />

      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Expertise />
        <VideoHero />
        <WhyChooseUs />
        <Pro />
        <FAQ />
        <CTA />
        <Contact />
      </main>


      <Footer />
      <ChatButton />
    </div>
  );
}

export default App;