import { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit2, Trash2, X } from 'lucide-react';
import { supabase, MatchResult, Team } from '../../lib/supabase';

export default function ResultsManagement() {
  const [results, setResults] = useState<(MatchResult & { team?: Team })[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingResult, setEditingResult] = useState<MatchResult | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    team_id: '',
    is_home: true,
    opponent: '',
    score_team: 0,
    score_opponent: 0,
    match_date: '',
  });

  useEffect(() => {
    loadResults();
    loadTeams();
  }, []);

  const loadResults = async () => {
    try {
      const { data: resultsData, error: resultsError } = await supabase
        .from('match_results')
        .select('*')
        .order('match_date', { ascending: false });

      if (resultsError) throw resultsError;

      const { data: teamsData, error: teamsError } = await supabase
        .from('teams')
        .select('*');

      if (teamsError) throw teamsError;

      const resultsWithTeams = (resultsData || []).map((result) => ({
        ...result,
        team: teamsData?.find((team) => team.id === result.team_id),
      }));

      setResults(resultsWithTeams);
    } catch (error) {
      console.error('Error loading results:', error);
      showMessage('error', 'Erreur lors du chargement des résultats');
    }
  };

  const loadTeams = async () => {
    try {
      const { data, error } = await supabase
        .from('teams')
        .select('*')
        .order('name', { ascending: true });

      if (error) throw error;
      setTeams(data || []);
    } catch (error) {
      console.error('Error loading teams:', error);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingResult) {
        const { error } = await supabase
          .from('match_results')
          .update({
            team_id: formData.team_id,
            is_home: formData.is_home,
            opponent: formData.opponent,
            score_team: formData.score_team,
            score_opponent: formData.score_opponent,
            match_date: formData.match_date,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingResult.id);

        if (error) throw error;
        showMessage('success', 'Résultat modifié avec succès');
      } else {
        const { error } = await supabase
          .from('match_results')
          .insert([{
            team_id: formData.team_id,
            is_home: formData.is_home,
            opponent: formData.opponent,
            score_team: formData.score_team,
            score_opponent: formData.score_opponent,
            match_date: formData.match_date,
          }]);

        if (error) throw error;
        showMessage('success', 'Résultat ajouté avec succès');
      }

      loadResults();
      handleCloseModal();
    } catch (error) {
      console.error('Error saving result:', error);
      showMessage('error', 'Erreur lors de la sauvegarde');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce résultat ?')) return;

    try {
      const { error } = await supabase
        .from('match_results')
        .delete()
        .eq('id', id);

      if (error) throw error;

      showMessage('success', 'Résultat supprimé avec succès');
      loadResults();
    } catch (error) {
      console.error('Error deleting result:', error);
      showMessage('error', 'Erreur lors de la suppression');
    }
  };

  const handleEdit = (result: MatchResult) => {
    setEditingResult(result);
    setFormData({
      team_id: result.team_id,
      is_home: result.is_home,
      opponent: result.opponent,
      score_team: result.score_team,
      score_opponent: result.score_opponent,
      match_date: result.match_date,
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      team_id: '',
      is_home: true,
      opponent: '',
      score_team: 0,
      score_opponent: 0,
      match_date: '',
    });
    setEditingResult(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const getResultBadge = (scoreTeam: number, scoreOpponent: number) => {
    if (scoreTeam > scoreOpponent) {
      return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded">Victoire</span>;
    } else if (scoreTeam < scoreOpponent) {
      return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded">Défaite</span>;
    } else {
      return <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-semibold rounded">Nul</span>;
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Résultats des matchs</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          <Plus size={20} />
          Ajouter un résultat
        </button>
      </div>

      {message && (
        <div className={`mb-4 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="grid gap-4">
        {results.map((result) => (
          <div key={result.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <h3 className="text-lg font-bold text-gray-900">{result.team?.name || 'Équipe inconnue'}</h3>
                  {getResultBadge(result.score_team, result.score_opponent)}
                  <span className="text-sm text-gray-500">
                    {result.is_home ? 'Domicile' : 'Extérieur'}
                  </span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">{result.team?.name}</p>
                    <p className="text-3xl font-bold text-gray-900">{result.score_team}</p>
                  </div>
                  <span className="text-2xl text-gray-400">-</span>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-1">{result.opponent}</p>
                    <p className="text-3xl font-bold text-gray-900">{result.score_opponent}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mt-3">
                  {new Date(result.match_date).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                  })}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(result)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit2 size={18} />
                </button>
                <button
                  onClick={() => handleDelete(result.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          </div>
        ))}

        {results.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500">Aucun résultat enregistré</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-gray-900">
                {editingResult ? 'Modifier le résultat' : 'Ajouter un résultat'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Équipe *
                  </label>
                  <select
                    value={formData.team_id}
                    onChange={(e) => setFormData({ ...formData, team_id: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Sélectionner une équipe</option>
                    {teams.map((team) => (
                      <option key={team.id} value={team.id}>
                        {team.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Lieu du match *
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        checked={formData.is_home}
                        onChange={() => setFormData({ ...formData, is_home: true })}
                        className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-gray-700">Domicile</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        checked={!formData.is_home}
                        onChange={() => setFormData({ ...formData, is_home: false })}
                        className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="text-gray-700">Extérieur</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Équipe adverse *
                  </label>
                  <input
                    type="text"
                    value={formData.opponent}
                    onChange={(e) => setFormData({ ...formData, opponent: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Nom de l'équipe adverse"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Score équipe *
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={formData.score_team}
                      onChange={(e) => setFormData({ ...formData, score_team: parseInt(e.target.value) || 0 })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Score adversaire *
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={formData.score_opponent}
                      onChange={(e) => setFormData({ ...formData, score_opponent: parseInt(e.target.value) || 0 })}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date du match *
                  </label>
                  <input
                    type="date"
                    value={formData.match_date}
                    onChange={(e) => setFormData({ ...formData, match_date: e.target.value })}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  {editingResult ? 'Modifier' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
