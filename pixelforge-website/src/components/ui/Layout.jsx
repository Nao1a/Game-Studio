import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import MusicPlayer from './MusicPlayer';
import KonamiEgg from './KonamiEgg';

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="layout">
      <Navbar />
      <KonamiEgg />
      <div className="page-content page-enter" key={location.pathname}>
        {children}
      </div>
      <Footer />
      <MusicPlayer />
    </div>
  );
}
