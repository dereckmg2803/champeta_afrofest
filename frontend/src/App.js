import "./App.css";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AboutFestival } from "./components/AboutFestival";
import { Lineup } from "./components/Lineup";
import { Experiences } from "./components/Experiences";
import { Culture } from "./components/Culture";
import { Tickets } from "./components/Tickets";
import { Community } from "./components/Community";
import { Allies } from "./components/Allies";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="App">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />
      
      {/* Header - Sticky Navigation */}
      <Header />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* About Festival */}
        <AboutFestival />
        
        {/* Lineup */}
        <Lineup />
        
        {/* Experiences */}
        <Experiences />
        
        {/* Culture - What is Champeta */}
        <Culture />
        
        {/* Tickets */}
        <Tickets />
        
        {/* Community & Diaspora */}
        <Community />
        
        {/* Allies */}
        <Allies />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
