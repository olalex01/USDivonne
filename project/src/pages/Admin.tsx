import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, Newspaper, Users, Award, Trophy } from 'lucide-react';
import NewsManagement from '../components/admin/NewsManagement';
import TeamsManagement from '../components/admin/TeamsManagement';
import SponsorsManagement from '../components/admin/SponsorsManagement';
import ResultsManagement from '../components/admin/ResultsManagement';

type Tab = 'news' | 'teams' | 'sponsors' | 'results';

export default function Admin() {
  const [activeTab, setActiveTab] = useState<Tab>('news');
  const { signOut, user } = useAuth();

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Administration</h1>
              <p className="text-sm text-gray-600 mt-1">Connecté: {user?.email}</p>
            </div>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
            >
              <LogOut size={18} />
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('news')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'news'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Newspaper size={20} />
                Actualités
              </button>
              <button
                onClick={() => setActiveTab('teams')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'teams'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users size={20} />
                Équipes
              </button>
              <button
                onClick={() => setActiveTab('sponsors')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'sponsors'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Award size={20} />
                Sponsors
              </button>
              <button
                onClick={() => setActiveTab('results')}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-colors ${
                  activeTab === 'results'
                    ? 'text-primary-600 border-b-2 border-primary-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Trophy size={20} />
                Résultats
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'news' && <NewsManagement />}
            {activeTab === 'teams' && <TeamsManagement />}
            {activeTab === 'sponsors' && <SponsorsManagement />}
            {activeTab === 'results' && <ResultsManagement />}
          </div>
        </div>
      </div>
    </div>
  );
}
