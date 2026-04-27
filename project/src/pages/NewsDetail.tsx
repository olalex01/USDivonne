import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, News as NewsType } from '../lib/supabase';

interface NewsDetailProps {
  newsId: string;
  onBack: () => void;
}

export default function NewsDetail({ newsId, onBack }: NewsDetailProps) {
  const [news, setNews] = useState<NewsType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNews();
  }, [newsId]);

  const loadNews = async () => {
    try {
      const { data, error } = await supabase
        .from('news')
        .select('*')
        .eq('id', newsId)
        .maybeSingle();

      if (error) throw error;
      setNews(data);
    } catch (error) {
      console.error('Error loading news:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Chargement...</div>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-4">Article non trouvé</p>
          <button
            onClick={onBack}
            className="text-primary-600 hover:text-primary-700 font-semibold"
          >
            Retour aux actualités
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-96 bg-primary-600 overflow-hidden">
        <img
          src={news.image_url}
          alt={news.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>

        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 w-full">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 text-white hover:text-secondary-400 transition-colors mb-6 group"
            >
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
              Retour aux actualités
            </button>

            <div className="inline-flex items-center gap-2 bg-secondary-400 text-primary-900 px-4 py-2 rounded-full mb-4 font-semibold text-sm">
              <div className="w-2 h-2 bg-primary-900 rounded-full"></div>
              ACTUALITÉ
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
              {news.title}
            </h1>

            <div className="flex items-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <Calendar size={18} />
                {formatDate(news.date)}
              </div>
              <div className="flex items-center gap-2">
                <Clock size={18} />
                5 min de lecture
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div className="prose prose-lg max-w-none">
            {news.content.split('\n').map((paragraph, index) => (
              paragraph.trim() && (
                <p key={index} className="text-gray-700 leading-relaxed mb-6">
                  {paragraph}
                </p>
              )
            ))}
          </div>
        </article>

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            <ArrowLeft size={20} />
            Retour aux actualités
          </button>
        </div>
      </div>
    </div>
  );
}
