import { Users, Trophy, ChevronDown, Mail, Phone, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { supabase, Team as TeamType, Coach } from '../lib/supabase';
import ScorencoWidget from './ScorencoWidget';

interface TeamData extends TeamType {
  coach?: Coach;
}

export default function Team() {
  const [selectedTeam, setSelectedTeam] = useState<TeamData | null>(null);
  const [teams, setTeams] = useState<TeamData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    try {
      const { data: teamsData, error: teamsError } = await supabase
        .from('teams')
        .select('*')
        .order('category', { ascending: true });

      if (teamsError) throw teamsError;

      const { data: coachesData, error: coachesError } = await supabase
        .from('coaches')
        .select('*');

      if (coachesError) throw coachesError;

      const teamsWithCoaches = (teamsData || []).map((team) => ({
        ...team,
        coach: coachesData?.find((coach) => coach.team_id === team.id),
      }));

      setTeams(teamsWithCoaches);
    } catch (error) {
      console.error('Error loading teams:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLevelColor = (level: string) => {
    if (level.includes('Régional 1')) return 'from-primary-600 to-primary-700';
    if (level.includes('Régional')) return 'from-primary-500 to-primary-600';
    if (level.includes('Départemental 1')) return 'from-primary-400 to-primary-500';
    if (level.includes('Départemental')) return 'from-primary-300 to-primary-400';
    if (level.includes('District 1')) return 'from-primary-200 to-primary-300';
    return 'from-gray-400 to-gray-500';
  };

  if (loading) {
    return (
      <div className="py-16 bg-gray-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Chargement...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="relative h-[400px] bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              'url(https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary-900/70 via-primary-900/50 to-gray-50" />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center">
          <Users className="text-white mb-6" size={72} strokeWidth={1.5} />
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Nos Équipes
          </h1>
          <p className="text-xl text-gray-100 max-w-2xl">
            Découvrez toutes les équipes du club et leurs encadrants
          </p>
        </div>
      </div>

      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((team) => (
            <div
              key={team.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group"
              onClick={() => setSelectedTeam(team)}
            >
              <div className={`h-3 bg-gradient-to-r ${getLevelColor(team.level)}`} />

              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{team.name}</h3>
                    <p className="text-sm text-gray-600">{team.category}</p>
                  </div>
                  {team.achievements && (
                    <Trophy className="text-amber-500 flex-shrink-0" size={24} />
                  )}
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Niveau</span>
                    <span className="font-semibold text-gray-900">{team.level}</span>
                  </div>

                  <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                    <span className="text-sm text-gray-600">Effectif</span>
                    <span className="font-semibold text-gray-900 flex items-center gap-1">
                      <Users size={16} />
                      {team.players}
                    </span>
                  </div>
                </div>

                {team.achievements && (
                  <div className="mb-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <p className="text-sm text-amber-800 font-medium">{team.achievements}</p>
                  </div>
                )}

                {team.link && (
                  <a
                    href={team.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mb-4 py-2 px-4 bg-primary-500 hover:bg-primary-600 text-white text-center rounded-lg font-medium transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Voir les résultats
                  </a>
                )}

                {team.coach && (
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={team.coach.photo}
                        alt={team.coach.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-xs text-gray-500">Entraîneur</p>
                        <p className="font-semibold text-gray-900">{team.coach.name}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-primary-600 font-medium text-sm group-hover:text-primary-700 transition-colors">
                      Voir les contacts
                      <ChevronDown size={16} className="group-hover:trangray-y-1 transition-transform" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        </div>
      </div>

      <ScorencoWidget />

      {selectedTeam && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedTeam(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-2 bg-gradient-to-r ${getLevelColor(selectedTeam.level)}`} />

            <div className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">
                    {selectedTeam.name}
                  </h3>
                  <p className="text-gray-600">{selectedTeam.level}</p>
                </div>
                <button
                  onClick={() => setSelectedTeam(null)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X size={24} className="text-gray-600" />
                </button>
              </div>

              {selectedTeam.coach && (
                <>
                  <div className="flex items-center gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                    <img
                      src={selectedTeam.coach.photo}
                      alt={selectedTeam.coach.name}
                      className="w-20 h-20 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Entraîneur</p>
                      <p className="text-xl font-bold text-gray-900">{selectedTeam.coach.name}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={`mailto:${selectedTeam.coach.email}`}
                      className="flex items-center gap-3 p-4 bg-primary-50 hover:bg-primary-100 rounded-xl transition-colors group"
                    >
                      <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Mail className="text-white" size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-primary-700 font-medium mb-1">Email</p>
                        <p className="text-gray-900 font-medium group-hover:text-primary-700 transition-colors">
                          {selectedTeam.coach.email}
                        </p>
                      </div>
                    </a>

                    <a
                      href={`tel:${selectedTeam.coach.phone}`}
                      className="flex items-center gap-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors group"
                    >
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <Phone className="text-white" size={20} />
                      </div>
                      <div>
                        <p className="text-xs text-blue-700 font-medium mb-1">Téléphone</p>
                        <p className="text-gray-900 font-medium group-hover:text-blue-700 transition-colors">
                          {selectedTeam.coach.phone}
                        </p>
                      </div>
                    </a>
                  </div>
                </>
              )}

              {selectedTeam.achievements && (
                <div className="mt-6 p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-2 mb-2">
                    <Trophy className="text-amber-600" size={20} />
                    <p className="font-semibold text-amber-900">Palmarès</p>
                  </div>
                  <p className="text-amber-800">{selectedTeam.achievements}</p>
                </div>
              )}

              {selectedTeam.link && (
                <div className="mt-6">
                  <a
                    href={selectedTeam.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full py-3 px-4 bg-primary-500 hover:bg-primary-600 text-white text-center rounded-xl font-semibold transition-colors"
                  >
                    Voir les résultats
                  </a>
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-bold text-gray-900 mb-1">{selectedTeam.players}</p>
                  <p className="text-sm text-gray-600">Joueurs</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl text-center">
                  <p className="text-lg font-bold text-gray-900 mb-1">{selectedTeam.level}</p>
                  <p className="text-sm text-gray-600">Niveau</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
