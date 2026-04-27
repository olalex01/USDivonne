import { Calendar, Clock, ArrowRight, Pin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, News as NewsType } from '../lib/supabase';

interface NewsProps {
  showAll?: boolean;
  onNewsClick?: (newsId: string) => void;
}

export default function News({ showAll = false, onNewsClick }: NewsProps) {
  const [newsItems, setNewsItems] = useState<NewsType[]>([]);
  const [loading, setLoading] = useState(true);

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
      setNewsItems(data || []);
    } catch (error) {
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  const getExcerpt = (content: string, maxLength: number = 120) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength).trim() + '...';
  };

  if (loading) {
    return (
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Chargement...</div>
        </div>
      </div>
    );
  }

  if (newsItems.length === 0) {
    return (
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">Aucune actualité pour le moment</div>
        </div>
      </div>
    );
  }

  const pinnedNews = newsItems.filter(item => item.pinned);
  const unpinnedNews = newsItems.filter(item => !item.pinned);

  const featuredNews = newsItems[0];
  const sideNews = showAll ? newsItems.slice(1) : newsItems.slice(1, 4);

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Actualités</h2>
          <p className="text-lg text-gray-700">Toute l'actualité du club</p>
        </div>

        {pinnedNews.length > 0 && (
          <div className="mb-12 space-y-8">
            <div className="flex items-center gap-2">
              <Pin className="text-amber-600" size={24} />
              <h3 className="text-2xl font-bold text-gray-900">Actualités à la une</h3>
            </div>
            {pinnedNews.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-xl border-2 border-amber-400"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      {formatDate(item.date)}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={16} />
                      {Math.ceil(item.content.length / 200)} min de lecture
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">
                    {item.title}
                  </h3>
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {item.content}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <article
            onClick={() => onNewsClick?.(featuredNews.id)}
            className="lg:col-span-2 bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
          >
            <div className="relative h-96 overflow-hidden">
              <img
                src={featuredNews.image_url}
                alt={featuredNews.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                {!featuredNews.pinned && (
                  <div className="inline-flex items-center gap-2 bg-secondary-400 text-primary-900 px-4 py-2 rounded-full mb-4 font-semibold text-sm">
                    <div className="w-2 h-2 bg-primary-900 rounded-full"></div>
                    À LA UNE
                  </div>
                )}

                <h3 className="text-3xl font-bold mb-4 leading-tight group-hover:text-secondary-400 transition-colors">
                  {featuredNews.title}
                </h3>

                <p className="text-lg text-gray-200 mb-6 leading-relaxed">
                  {getExcerpt(featuredNews.content, 200)}
                </p>

                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    {formatDate(featuredNews.date)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} />
                    5 min de lecture
                  </div>
                </div>
              </div>
            </div>
          </article>

          <div className="space-y-6">
            {sideNews.map((item) => (
              <article
                key={item.id}
                onClick={() => onNewsClick?.(item.id)}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div className="flex gap-4 p-4">
                  <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden rounded-lg">
                    <img
                      src={item.image_url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <Calendar size={14} />
                      {formatDate(item.date)}
                    </div>

                    <h4 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                      {getExcerpt(item.content, 80)}
                    </p>

                    <div className="flex items-center gap-1 text-primary-600 font-semibold text-sm group-hover:gap-2 transition-all">
                      Lire la suite
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {!showAll && newsItems.length > 4 && (
          <div className="text-center mt-12">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('navigate', { detail: 'news' }))}
              className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
            >
              Voir toutes les actualités
              <ArrowRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
