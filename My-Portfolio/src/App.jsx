import React from 'react';
import NavBar from './assets/components/NavBar/NavBar';
import Hero from './assets/components/Hero/Hero';
import About from './assets/components/About/About';
import SoftSkills from './assets/components/SoftSkills/SoftSkills';
import Success from './assets/components/Success/Success';
import Contact from './assets/components/Contact/Contact';
import Footer from './assets/components/Footer/Footer';


const App = () => {
  return (
    <div>
     
     
     <NavBar />
     <Hero />
     <About />
     <SoftSkills />
     <Success/>
     <Contact/>
     <Footer />
     </div>
  );
}

export default App; 