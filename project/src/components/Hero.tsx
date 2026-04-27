import { ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Hero() {
  const [loading, setLoading] = useState(true);
  const [teamsCount, setTeamsCount] = useState(0);

  useEffect(() => {
    loadTeamsCount();
  }, []);

  const loadTeamsCount = async () => {
    try {
      const { count, error } = await supabase
        .from('teams')
        .select('*', { count: 'exact', head: true });

      if (error) throw error;
      setTeamsCount(count || 0);
    } catch (error) {
      console.error('Error loading teams count:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="relative h-[600px] bg-primary-600 animate-pulse"></div>
    );
  }

  return (
    <div className="relative h-[600px] bg-primary-600 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=1920)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/95 via-primary-800/85 to-primary-700/50"></div>
      </div>

      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center pb-32">
        <div className="max-w-2xl text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Bienvenue à l'Union Sportive Divonnaise
          </h1>

          <p className="text-xl text-secondary-50 mb-8 leading-relaxed">
            Plus qu'un club, une famille. Rejoignez-nous dans notre quête d'excellence et de passion pour le football.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => {
                window.dispatchEvent(new CustomEvent('navigate', { detail: 'contact' }));
                setTimeout(() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                  }
                }, 100);
              }}
              className="group bg-secondary-400 hover:bg-secondary-500 text-primary-900 px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-secondary-400/50 cursor-pointer"
            >
              Rejoignez-nous
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-900/50 to-transparent p-8 z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-6 text-white">
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">{teamsCount}</div>
            <div className="text-sm text-secondary-200">Équipes</div>
          </div>
          <div className="text-center border-l border-r border-white/20">
            <div className="text-4xl font-bold mb-1">250+</div>
            <div className="text-sm text-secondary-200">Membres actifs</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold mb-1">35</div>
            <div className="text-sm text-secondary-200">Ans d'histoire</div>
          </div>
        </div>
      </div>
    </div>
  );
}
