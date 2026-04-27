import { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit2, Trash2, Save, X, ExternalLink } from 'lucide-react';
import { supabase, Sponsor } from '../../lib/supabase';

export default function SponsorsManagement() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    logo_url: '',
    website_url: '',
    tier: 'bronze' as 'gold' | 'silver' | 'bronze',
  });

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
      alert('Erreur lors du chargement des sponsors');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editingId) {
        const { error } = await supabase
          .from('sponsors')
          .update({
            ...formData,
            website_url: formData.website_url || null,
            updated_at: new Date().toISOString(),
          })
          .eq('id', editingId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('sponsors')
          .insert([{
            ...formData,
            website_url: formData.website_url || null,
          }]);

        if (error) throw error;
      }

      resetForm();
      loadSponsors();
    } catch (error) {
      console.error('Error saving sponsor:', error);
      alert('Erreur lors de la sauvegarde du sponsor');
    }
  };

  const handleEdit = (sponsor: Sponsor) => {
    setEditingId(sponsor.id);
    setFormData({
      name: sponsor.name,
      logo_url: sponsor.logo_url,
      website_url: sponsor.website_url || '',
      tier: sponsor.tier,
    });
    setIsAdding(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce sponsor ?')) return;

    try {
      const { error } = await supabase
        .from('sponsors')
        .delete()
        .eq('id', id);

      if (error) throw error;
      loadSponsors();
    } catch (error) {
      console.error('Error deleting sponsor:', error);
      alert('Erreur lors de la suppression du sponsor');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      logo_url: '',
      website_url: '',
      tier: 'bronze',
    });
    setIsAdding(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Gestion des Sponsors</h2>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <Plus size={20} />
            Ajouter un sponsor
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg space-y-4">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            {editingId ? 'Modifier le sponsor' : 'Nouveau sponsor'}
          </h3>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom du sponsor *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL du logo *
            </label>
            <input
              type="url"
              required
              value={formData.logo_url}
              onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
              placeholder="https://example.com/logo.png"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              URL du site web (optionnel)
            </label>
            <input
              type="url"
              value={formData.website_url}
              onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
              placeholder="https://example.com"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Niveau du sponsor *
            </label>
            <select
              required
              value={formData.tier}
              onChange={(e) => setFormData({ ...formData, tier: e.target.value as 'gold' | 'silver' | 'bronze' })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="gold">🥇 Gold - Partenaire Premium</option>
              <option value="silver">🥈 Silver - Partenaire Principal</option>
              <option value="bronze">🥉 Bronze - Partenaire</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition-colors"
            >
              <Save size={18} />
              Enregistrer
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="flex items-center gap-2 bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-lg transition-colors"
            >
              <X size={18} />
              Annuler
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sponsors.map((sponsor) => (
          <div key={sponsor.id} className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-40 bg-gray-100 flex items-center justify-center p-4">
              <img
                src={sponsor.logo_url}
                alt={sponsor.name}
                className="max-w-full max-h-full object-contain"
              />
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{sponsor.name}</h3>
                    <span className="text-sm">
                      {sponsor.tier === 'gold' && '🥇'}
                      {sponsor.tier === 'silver' && '🥈'}
                      {sponsor.tier === 'bronze' && '🥉'}
                    </span>
                  </div>
                  {sponsor.website_url && (
                    <a
                      href={sponsor.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-primary-600 hover:text-primary-700 mt-1"
                    >
                      <ExternalLink size={14} />
                      Site web
                    </a>
                  )}
                  <p className="text-sm text-gray-600 mt-1">
                    {sponsor.tier === 'gold' && 'Partenaire Premium'}
                    {sponsor.tier === 'silver' && 'Partenaire Principal'}
                    {sponsor.tier === 'bronze' && 'Partenaire'}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => handleEdit(sponsor)}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg transition-colors text-sm"
                >
                  <Edit2 size={16} />
                  Modifier
                </button>
                <button
                  onClick={() => handleDelete(sponsor.id)}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition-colors text-sm"
                >
                  <Trash2 size={16} />
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sponsors.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          Aucun sponsor pour le moment. Cliquez sur "Ajouter un sponsor" pour commencer.
        </div>
      )}
    </div>
  );
}
