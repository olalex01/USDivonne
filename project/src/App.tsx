import { useState, useEffect } from 'react';
import { useAuth } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Sponsors from './components/Sponsors';
import News from './components/News';
import Team from './components/Team';
import Contact from './components/Contact';
import Club from './components/Club';
import Footer from './components/Footer';
import QuickLinks from './components/QuickLinks';
import Instagram from './components/Instagram';
import Login from './pages/Login';
import Admin from './pages/Admin';
import NewsDetail from './pages/NewsDetail';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedNewsId, setSelectedNewsId] = useState<string | null>(null);
  const { user, loading } = useAuth();

  useEffect(() => {
    const handleNavigate = (e: Event) => {
      const customEvent = e as CustomEvent;
      setActiveSection(customEvent.detail);
      setSelectedNewsId(null);
    };
    window.addEventListener('navigate', handleNavigate);
    return () => window.removeEventListener('navigate', handleNavigate);
  }, []);

  const handleNewsClick = (newsId: string) => {
    setSelectedNewsId(newsId);
  };

  const handleBackToNews = () => {
    setSelectedNewsId(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-secondary-700">Chargement...</div>
      </div>
    );
  }

  if (activeSection === 'admin') {
    if (!user) {
      return <Login />;
    }
    return <Admin />;
  }

  if (selectedNewsId) {
    return <NewsDetail newsId={selectedNewsId} onBack={handleBackToNews} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeSection={activeSection} setActiveSection={setActiveSection} />

      <main>
        {activeSection === 'home' && (
          <>
            <Hero />
            <QuickLinks />
            <News homeOnly onNewsClick={handleNewsClick} />
            <Sponsors />
            <Instagram />
          </>
        )}

        {activeSection === 'team' && <Team />}

        {activeSection === 'news' && <News showAll onNewsClick={handleNewsClick} />}

        {activeSection === 'club' && <Club />}

{activeSection === 'contact' && <Contact />}
      </main>

      <Footer />
    </div>
  );
}

export default App;
