import React from 'react';
import StarField from './components/StarField';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Achievements from './components/Achievements';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './styles/global.css';

const App: React.FC = () => {
  return (
    <>
      <StarField />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Achievements />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
