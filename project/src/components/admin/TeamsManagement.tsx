import { useState, useEffect } from 'react';
import { supabase, Team, Coach } from '../../lib/supabase';
import { Plus, CreditCard as Edit, Trash2, X, AlertCircle, Check } from 'lucide-react';

export default function TeamsManagement() {
  const [teams, setTeams] = useState<(Team & { coach?: Coach })[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTeam, setEditingTeam] = useState<(Team & { coach?: Coach }) | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    level: '',
    players: 0,
    achievements: '',
    link: '',
    coach_name: '',
    coach_email: '',
    coach_phone: '',
  });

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
      showMessage('error', 'Erreur lors du chargement des équipes');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingTeam) {
        const { error: teamError } = await supabase
          .from('teams')
          .update({
            name: formData.name,
            category: formData.category,
            level: formData.level,
            players: formData.players,
            achievements: formData.achievements || null,
            link: formData.link || null,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingTeam.id);

        if (teamError) throw teamError;

        if (editingTeam.coach) {
          const { error: coachError } = await supabase
            .from('coaches')
            .update({
              name: formData.coach_name,
              email: formData.coach_email,
              phone: formData.coach_phone,
              updated_at: new Date().toISOString(),
            })
            .eq('id', editingTeam.coach.id);

          if (coachError) throw coachError;
        }

        showMessage('success', 'Équipe modifiée avec succès');
      } else {
        const { data: teamData, error: teamError } = await supabase
          .from('teams')
          .insert([{
            name: formData.name,
            category: formData.category,
            level: formData.level,
            players: formData.players,
            achievements: formData.achievements || null,
            link: formData.link || null,
          }])
          .select()
          .single();

        if (teamError) throw teamError;

        const { error: coachError } = await supabase
          .from('coaches')
          .insert([{
            team_id: teamData.id,
            name: formData.coach_name,
            email: formData.coach_email,
            phone: formData.coach_phone,
            photo: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
          }]);

        if (coachError) throw coachError;

        showMessage('success', 'Équipe ajoutée avec succès');
      }

      setShowModal(false);
      resetForm();
      loadTeams();
    } catch (error) {
      showMessage('error', 'Erreur lors de la sauvegarde');
    }
  };

  const handleDelete = async (team: Team & { coach?: Coach }) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette équipe ?')) return;

    try {
      const { error } = await supabase.from('teams').delete().eq('id', team.id);
      if (error) throw error;
      showMessage('success', 'Équipe supprimée avec succès');
      loadTeams();
    } catch (error) {
      showMessage('error', 'Erreur lors de la suppression');
    }
  };

  const handleEdit = (team: Team & { coach?: Coach }) => {
    setEditingTeam(team);
    setFormData({
      name: team.name,
      category: team.category,
      level: team.level,
      players: team.players,
      achievements: team.achievements || '',
      link: team.link || '',
      coach_name: team.coach?.name || '',
      coach_email: team.coach?.email || '',
      coach_phone: team.coach?.phone || '',
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      level: '',
      players: 0,
      achievements: '',
      link: '',
      coach_name: '',
      coach_email: '',
      coach_phone: '',
    });
    setEditingTeam(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  if (loading) {
    return <div className="text-center py-12">Chargement...</div>;
  }

  return (
    <div>
      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-center gap-3 ${
            message.type === 'success'
              ? 'bg-primary-50 border border-primary-200'
              : 'bg-red-50 border border-red-200'
          }`}
        >
          {message.type === 'success' ? (
            <Check className="text-primary-500 flex-shrink-0" size={20} />
          ) : (
            <AlertCircle className="text-red-500 flex-shrink-0" size={20} />
          )}
          <p className={message.type === 'success' ? 'text-primary-800' : 'text-red-800'}>
            {message.text}
          </p>
        </div>
      )}

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-900">Gestion des équipes</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
        >
          <Plus size={20} />
          Ajouter une équipe
        </button>
      </div>

      <div className="space-y-4">
        {teams.map((team) => (
          <div key={team.id} className="bg-gray-50 rounded-lg p-4">
            <div className="flex gap-4 items-start">
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{team.name}</h3>
                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  <div>
                    <span className="text-gray-600">Catégorie: </span>
                    <span className="text-gray-900">{team.category}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Niveau: </span>
                    <span className="text-gray-900">{team.level}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Effectif: </span>
                    <span className="text-gray-900">{team.players} joueurs</span>
                  </div>
                  {team.achievements && (
                    <div className="col-span-2">
                      <span className="text-gray-600">Palmarès: </span>
                      <span className="text-gray-900">{team.achievements}</span>
                    </div>
                  )}
                  {team.link && (
                    <div className="col-span-2">
                      <span className="text-gray-600">Lien: </span>
                      <a
                        href={team.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 underline"
                      >
                        Voir les résultats
                      </a>
                    </div>
                  )}
                </div>
                {team.coach && (
                  <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-200">
                    <img
                      src={team.coach.photo}
                      alt={team.coach.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{team.coach.name}</p>
                      <p className="text-xs text-gray-600">{team.coach.email}</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(team)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit size={20} />
                </button>
                <button
                  onClick={() => handleDelete(team)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {teams.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            Aucune équipe pour le moment
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingTeam ? 'Modifier l\'équipe' : 'Nouvelle équipe'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="border-b border-gray-200 pb-6">
                <h4 className="font-semibold text-gray-900 mb-4">Informations de l'équipe</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom de l'équipe
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catégorie
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Séniors, U19, U17..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Niveau
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.level}
                      onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Régional 1, Départemental..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Effectif
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.players}
                      onChange={(e) => setFormData({ ...formData, players: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Palmarès (optionnel)
                    </label>
                    <input
                      type="text"
                      value={formData.achievements}
                      onChange={(e) => setFormData({ ...formData, achievements: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Champion Régional 2025..."
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Lien vers les résultats (optionnel)
                    </label>
                    <input
                      type="url"
                      value={formData.link}
                      onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="https://..."
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-4">Responsable de l'équipe</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nom
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.coach_name}
                      onChange={(e) => setFormData({ ...formData, coach_name: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.coach_email}
                      onChange={(e) => setFormData({ ...formData, coach_email: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.coach_phone}
                      onChange={(e) => setFormData({ ...formData, coach_phone: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="+33 6 12 34 56 78"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
                >
                  {editingTeam ? 'Modifier' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
