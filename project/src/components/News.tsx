import { Calendar, Clock, ArrowRight, Pin } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, News as NewsType } from '../lib/supabase';

interface NewsProps {
  showAll?: boolean;
  homeOnly?: boolean;
  onNewsClick?: (newsId: string) => void;
}

export default function News({ showAll = false, homeOnly = false, onNewsClick }: NewsProps) {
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

  // Layout: 1 featured (grande), 2 side, rest in list
  const featuredNews = unpinnedNews[0];
  const sideNews = unpinnedNews.slice(1, 3);
  const restNews = showAll ? unpinnedNews.slice(3) : unpinnedNews.slice(3, 7);

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Actualités</h2>
          <p className="text-lg text-gray-700">Toute l'actualité du club</p>
        </div>

        {/* Pinned news — full width, large */}
        {pinnedNews.length > 0 && (
          <div className="mb-10 space-y-6">
            {pinnedNews.map((item) => (
              <article
                key={item.id}
                onClick={() => onNewsClick?.(item.id)}
                className="relative rounded-2xl overflow-hidden shadow-xl cursor-pointer group h-[480px]"
              >
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"></div>
                <div className="absolute top-5 left-5">
                  <span className="inline-flex items-center gap-2 bg-amber-400 text-gray-900 px-4 py-2 rounded-full font-bold text-sm shadow">
                    <Pin size={14} />
                    À LA UNE
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                  <div className="flex items-center gap-5 text-sm text-gray-300 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar size={15} />
                      {formatDate(item.date)}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={15} />
                      {Math.ceil(item.content.length / 200)} min de lecture
                    </div>
                  </div>
                  <h3 className="text-4xl font-bold mb-4 leading-tight group-hover:text-amber-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-lg text-gray-200 max-w-3xl line-clamp-2">
                    {getExcerpt(item.content, 200)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Featured + 2 side news */}
        {featuredNews && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 items-start">
            {/* Grande actualité à gauche */}
            <article
              onClick={() => onNewsClick?.(featuredNews.id)}
              className="lg:col-span-2 relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 cursor-pointer group h-[420px]"
            >
              <img
                src={featuredNews.image_url}
                alt={featuredNews.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="flex items-center gap-4 text-sm text-gray-300 mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar size={15} />
                    {formatDate(featuredNews.date)}
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={15} />
                    {Math.ceil(featuredNews.content.length / 200)} min de lecture
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-3 leading-tight group-hover:text-secondary-400 transition-colors">
                  {featuredNews.title}
                </h3>
                <p className="text-gray-200 line-clamp-2">
                  {getExcerpt(featuredNews.content, 160)}
                </p>
              </div>
            </article>

            {/* 2 actualités à droite, l'une sous l'autre */}
            <div className="flex flex-col gap-6">
              {sideNews.map((item) => (
                <article
                  key={item.id}
                  onClick={() => onNewsClick?.(item.id)}
                  className="relative rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 cursor-pointer group h-[196px]"
                >
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="flex items-center gap-2 text-xs text-gray-300 mb-2">
                      <Calendar size={13} />
                      {formatDate(item.date)}
                    </div>
                    <h4 className="font-bold text-base leading-snug line-clamp-2 group-hover:text-secondary-400 transition-colors">
                      {item.title}
                    </h4>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Reste des actualités en liste horizontale */}
        {!homeOnly && restNews.length > 0 && (
          <div className="space-y-4">
            {restNews.map((item) => (
              <article
                key={item.id}
                onClick={() => onNewsClick?.(item.id)}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 cursor-pointer group flex gap-5 p-4"
              >
                <div className="relative w-32 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-1">
                    <div className="flex items-center gap-1">
                      <Calendar size={13} />
                      {formatDate(item.date)}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={13} />
                      {Math.ceil(item.content.length / 200)} min de lecture
                    </div>
                  </div>
                  <h4 className="font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-600 line-clamp-1">
                    {getExcerpt(item.content, 100)}
                  </p>
                </div>
                <div className="flex items-center flex-shrink-0">
                  <span className="flex items-center gap-1 text-primary-600 font-semibold text-sm group-hover:gap-2 transition-all">
                    Lire la suite
                    <ArrowRight size={15} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {!homeOnly && !showAll && unpinnedNews.length > 7 && (
          <div className="text-center mt-10">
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
