  import Navbar from "../components/Navbar";
  import Home from "../components/Home";
  import LifeSection from "../components/LifeScetion";
  import Specialties from "../components/main";
  import Work from "@/components/Work";
  import HeroSection from "../components/HeroSection";
  import Faqs from "../components/Faqs";
  import Footer from "../components/Footer";
    
  export default function Site() {
    return (
    
        <main className="bg-[#f0efed] min-h-screen">
          <Navbar/>
          <Home />
          <LifeSection />
          <Specialties />
          <Work/>
          <HeroSection />
          <Faqs />
          < Footer  />
         
          
          
        </main>
    
    );
  }
