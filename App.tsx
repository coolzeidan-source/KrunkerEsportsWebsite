

import React, { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TeamSection from './components/TeamSection';
import ProjectsSection from './components/ProjectsSection';
import EsportsSection from './components/EsportsSection';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import BackgroundVideo from './components/BackgroundVideo';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TournamentsPage from './pages/TournamentsPage';
import PlayersPage from './pages/PlayersPage';
import PlayerDetailPage from './pages/PlayerDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import Announcement from './components/Announcement';

const App: React.FC = () => {
  const path = window.location.pathname;

  useEffect(() => {
    if (path === '/') {
      const hash = window.location.hash;
      if (hash) {
        const timer = setTimeout(() => {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [path]);

  const isPlayerDetailPage = path.startsWith('/players/') && path.split('/').length === 3 && path.split('/')[2];
  const validPaths = ['/', '/terms-of-service', '/privacy-policy', '/tournaments', '/players'];
  const is404 = !validPaths.includes(path) && !isPlayerDetailPage;

  if (is404) {
    return (
      <div className="relative custom-cursor-container select-none">
        <CustomCursor />
        <NotFoundPage />
      </div>
    );
  }

  const renderPage = () => {
    if (isPlayerDetailPage) {
        const playerName = path.split('/')[2];
        return <PlayerDetailPage playerName={playerName} />;
    }
    if (path === '/terms-of-service') {
      return <TermsOfService />;
    }
    if (path === '/privacy-policy') {
      return <PrivacyPolicy />;
    }
    if (path === '/tournaments') {
      return <TournamentsPage />;
    }
    if (path === '/players') {
      return <PlayersPage />;
    }

    return (
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
        <HeroSection />
        <TeamSection />
        <ProjectsSection />
        <EsportsSection />
      </main>
    );
  };
  
  const noVideoPaths = ['/terms-of-service', '/privacy-policy', '/players'];
  const shouldShowVideo = !noVideoPaths.includes(path) && !isPlayerDetailPage;

  const NoAnnouncementPaths = ['/terms-of-service', '/privacy-policy'];
  const shouldShowAnnouncement = !NoAnnouncementPaths.includes(path) && !isPlayerDetailPage;


  return (
    <div className={`relative custom-cursor-container select-none flex flex-col min-h-screen ${path === '/players' || isPlayerDetailPage ? 'players-page-bg' : ''}`}>
      {shouldShowVideo && <BackgroundVideo />}
      {shouldShowAnnouncement && <Announcement />}
      <CustomCursor />
      <Header />
      <div className="flex-grow">
        {renderPage()}
      </div>
      <Footer />
    </div>
  );
};

export default App;