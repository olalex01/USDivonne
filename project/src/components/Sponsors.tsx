import { useEffect, useState } from 'react';
import { supabase, Sponsor } from '../lib/supabase';

export default function Sponsors() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);

  useEffect(() => {
    loadSponsors();
  }, []);

  const loadSponsors = async () => {
    try {
      const { data, error } = await supabase
        .from('sponsors')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) throw error;

      const sortedData = (data || []).sort((a, b) => {
        const tierOrder = { gold: 1, silver: 2, bronze: 3 };
        return tierOrder[a.tier] - tierOrder[b.tier];
      });

      setSponsors(sortedData);
    } catch (error) {
      console.error('Error loading sponsors:', error);
    }
  };

  if (sponsors.length === 0) {
    return null;
  }

  const duplicatedSponsors = [...sponsors, ...sponsors, ...sponsors];

  return (
    <div className="bg-white py-8 overflow-hidden border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <h2 className="text-center text-2xl font-bold text-gray-900">Nos Partenaires</h2>
      </div>

      <div className="relative flex justify-center">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10"></div>

        <div className="flex animate-scroll items-center">
          {duplicatedSponsors.map((sponsor, index) => (
            <div
              key={`${sponsor.id}-${index}`}
              className="flex-shrink-0 mx-8 flex items-center justify-center"
              style={{ width: '200px', height: '100px' }}
            >
              {sponsor.website_url ? (
                <a
                  href={sponsor.website_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={sponsor.logo_url}
                    alt={sponsor.name}
                    className="w-full h-full object-contain grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
                  />
                </a>
              ) : (
                <img
                  src={sponsor.logo_url}
                  alt={sponsor.name}
                  className="w-full h-full object-contain grayscale opacity-70"
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          5% {
            transform: translateX(0);
          }
          20% {
            transform: translateX(-16.666%);
          }
          25% {
            transform: translateX(-16.666%);
          }
          40% {
            transform: translateX(-33.333%);
          }
          45% {
            transform: translateX(-33.333%);
          }
          60% {
            transform: translateX(-50%);
          }
          65% {
            transform: translateX(-50%);
          }
          80% {
            transform: translateX(-66.666%);
          }
          85% {
            transform: translateX(-66.666%);
          }
          100% {
            transform: translateX(-83.333%);
          }
        }

        .animate-scroll {
          animation: scroll 50s ease-in-out infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
}
