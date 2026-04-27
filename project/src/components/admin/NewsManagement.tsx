import { useState, useEffect } from 'react';
import { supabase, News } from '../../lib/supabase';
import { Plus, CreditCard as Edit, Trash2, X, AlertCircle, Check, Pin, PinOff } from 'lucide-react';

export default function NewsManagement() {
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingNews, setEditingNews] = useState<News | null>(null);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image_url: '',
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .order('pinned', { ascending: false })
        .order('date', { ascending: false });

      if (error) throw error;
      setNews(data || []);
    } catch (error) {
      showMessage('error', 'Erreur lors du chargement des actualités');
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

    const dataToSave = {
      ...formData,
      image_url: formData.image_url || 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg',
    };

    try {
      if (editingNews) {
        const { error } = await supabase
          .from('news')
          .update({ ...dataToSave, updated_at: new Date().toISOString() })
          .eq('id', editingNews.id);

        if (error) throw error;
        showMessage('success', 'Actualité modifiée avec succès');
      } else {
        const { error } = await supabase
          .from('news')
          .insert([dataToSave]);

        if (error) throw error;
        showMessage('success', 'Actualité ajoutée avec succès');
      }

      setShowModal(false);
      resetForm();
      loadNews();
    } catch (error) {
      showMessage('error', 'Erreur lors de la sauvegarde');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer cette actualité ?')) return;

    try {
      const { error } = await supabase.from('news').delete().eq('id', id);
      if (error) throw error;
      showMessage('success', 'Actualité supprimée avec succès');
      loadNews();
    } catch (error) {
      showMessage('error', 'Erreur lors de la suppression');
    }
  };

  const handleEdit = (newsItem: News) => {
    setEditingNews(newsItem);
    setFormData({
      title: newsItem.title,
      content: newsItem.content,
      image_url: newsItem.image_url,
      date: newsItem.date.split('T')[0],
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      content: '',
      image_url: '',
      date: new Date().toISOString().split('T')[0],
    });
    setEditingNews(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    resetForm();
  };

  const togglePin = async (newsItem: News) => {
    try {
      const { error } = await supabase
        .from('news')
        .update({ pinned: !newsItem.pinned, updated_at: new Date().toISOString() })
        .eq('id', newsItem.id);

      if (error) throw error;
      showMessage('success', newsItem.pinned ? 'Actualité désépinglée' : 'Actualité épinglée');
      loadNews();
    } catch (error) {
      showMessage('error', 'Erreur lors de la modification');
    }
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
        <h2 className="text-xl font-bold text-gray-900">Gestion des actualités</h2>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition-colors"
        >
          <Plus size={20} />
          Ajouter une actualité
        </button>
      </div>

      <div className="space-y-4">
        {news.map((item) => (
          <div
            key={item.id}
            className={`rounded-lg p-4 flex gap-4 ${
              item.pinned
                ? 'bg-amber-50 border-2 border-amber-300'
                : 'bg-gray-50'
            }`}
          >
            <img
              src={item.image_url}
              alt={item.title}
              className="w-32 h-24 object-cover rounded-lg"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                {item.pinned && (
                  <span className="flex items-center gap-1 px-2 py-0.5 bg-amber-200 text-amber-800 text-xs font-semibold rounded-full">
                    <Pin size={12} />
                    Épinglée
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-2 line-clamp-2">{item.content}</p>
              <p className="text-xs text-gray-500">
                {new Date(item.date).toLocaleDateString('fr-FR')}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => togglePin(item)}
                className={`p-2 rounded-lg transition-colors ${
                  item.pinned
                    ? 'text-amber-600 hover:bg-amber-100'
                    : 'text-gray-600 hover:bg-gray-200'
                }`}
                title={item.pinned ? 'Désépingler' : 'Épingler'}
              >
                {item.pinned ? <PinOff size={20} /> : <Pin size={20} />}
              </button>
              <button
                onClick={() => handleEdit(item)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit size={20} />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}

        {news.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            Aucune actualité pour le moment
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-gray-900">
                {editingNews ? 'Modifier l\'actualité' : 'Nouvelle actualité'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} className="text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Titre
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contenu
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  URL de l'image (optionnel)
                </label>
                <input
                  type="url"
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="https://images.pexels.com/..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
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
                  {editingNews ? 'Modifier' : 'Ajouter'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
