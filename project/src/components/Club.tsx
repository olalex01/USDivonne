import { Heart, Trophy, Users, Handshake, Target, Shield } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, Sponsor } from '../lib/supabase';

export default function Club() {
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

  const values = [
    {
      icon: Heart,
      title: 'Passion',
      description: 'L\'amour du football et le plaisir de jouer ensemble animent chaque membre du club.',
    },
    {
      icon: Trophy,
      title: 'Excellence',
      description: 'Nous visons l\'excellence sportive tout en valorisant le dépassement de soi.',
    },
    {
      icon: Users,
      title: 'Solidarité',
      description: 'L\'esprit d\'équipe et l\'entraide sont au cœur de notre philosophie.',
    },
    {
      icon: Shield,
      title: 'Respect',
      description: 'Le respect des adversaires, des règles et de tous les acteurs du football.',
    },
    {
      icon: Target,
      title: 'Formation',
      description: 'Développer les talents et transmettre les valeurs du sport aux jeunes générations.',
    },
    {
      icon: Handshake,
      title: 'Fair-play',
      description: 'Jouer dans l\'esprit du jeu et accepter la victoire comme la défaite avec dignité.',
    },
  ];

  const goldSponsors = sponsors.filter(s => s.tier === 'gold');
  const silverSponsors = sponsors.filter(s => s.tier === 'silver');
  const bronzeSponsors = sponsors.filter(s => s.tier === 'bronze');

  return (
    <div className="min-h-screen bg-white">
      <div
        className="relative h-80 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=1920)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-primary-700/70"></div>
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Le Club</h1>
            <p className="text-xl text-gray-100">Plus de 35 ans d'histoire et de passion</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Notre Histoire</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                Fondée en 1991, l'Union Sportive Divonnaise est née de la passion d'un groupe d'amis désireux de
                promouvoir le football dans notre région. Ce qui a commencé comme une simple équipe
                amateur s'est transformé au fil des années en un club structuré et reconnu.
              </p>
              <p>
                Au cours de ces trois décennies, nous avons connu de nombreux succès sportifs, mais
                surtout, nous avons formé des centaines de jeunes joueurs qui ont pu s'épanouir tant
                sur le plan sportif que personnel. Notre club s'est toujours distingué par son esprit
                familial et sa volonté de rendre le football accessible à tous.
              </p>
              <p>
                Aujourd'hui, avec 8 équipes et plus de 250 licenciés, l'Union Sportive Divonnaise continue de
                grandir tout en restant fidèle à ses valeurs fondatrices. Chaque saison apporte son
                lot de défis, de victoires et de moments de partage qui enrichissent l'histoire de
                notre club.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src="https://images.pexels.com/photos/114296/pexels-photo-114296.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
              alt="Histoire du club"
              className="rounded-2xl shadow-lg w-full h-48 object-cover"
            />
            <img
              src="https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
              alt="Équipe historique"
              className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
            />
            <img
              src="https://images.pexels.com/photos/260024/pexels-photo-260024.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
              alt="Stade"
              className="rounded-2xl shadow-lg w-full h-48 object-cover"
            />
            <img
              src="https://images.pexels.com/photos/262524/pexels-photo-262524.jpeg?auto=compress&cs=tinysrgb&w=400&h=300"
              alt="Célébration"
              className="rounded-2xl shadow-lg w-full h-48 object-cover mt-8"
            />
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Valeurs</h2>
            <p className="text-lg text-gray-700">Les principes qui guident notre club au quotidien</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-gray-50 rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary-900 to-primary-700 rounded-3xl p-12 text-white mb-20">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">Notre Mission</h2>
            <p className="text-xl text-gray-100 leading-relaxed mb-8">
              Promouvoir le football pour tous, développer les talents locaux et créer une communauté
              sportive forte basée sur le respect, l'engagement et la passion du jeu. Nous nous engageons
              à offrir un environnement sûr et stimulant où chaque joueur peut progresser à son rythme
              et s'épanouir.
            </p>
            <div className="grid grid-cols-3 gap-8 mt-12">
              <div>
                <div className="text-4xl font-bold text-white mb-2">8</div>
                <div className="text-gray-200">Équipes</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">250+</div>
                <div className="text-gray-200">Licenciés</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">35</div>
                <div className="text-gray-200">Ans d'existence</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Partenaires</h2>
            <p className="text-lg text-gray-700">
              Ils nous font confiance et nous soutiennent dans notre développement
            </p>
          </div>

          <div className="space-y-12">
            {goldSponsors.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-primary-600 mb-6 text-center">Partenaires Gold</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  {goldSponsors.map((sponsor) => (
                    <a
                      key={sponsor.id}
                      href={sponsor.website_url || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border-4 border-primary-500 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                    >
                      <img
                        src={sponsor.logo_url}
                        alt={sponsor.name}
                        className="w-full h-32 object-contain rounded-xl mb-4"
                      />
                      <h4 className="text-xl font-bold text-gray-900 text-center">{sponsor.name}</h4>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {silverSponsors.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-primary-500 mb-6 text-center">Partenaires Silver</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  {silverSponsors.map((sponsor) => (
                    <a
                      key={sponsor.id}
                      href={sponsor.website_url || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white border-2 border-primary-300 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                    >
                      <img
                        src={sponsor.logo_url}
                        alt={sponsor.name}
                        className="w-full h-24 object-contain rounded-lg mb-3"
                      />
                      <h4 className="text-lg font-semibold text-gray-900 text-center">{sponsor.name}</h4>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {bronzeSponsors.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-gray-600 mb-6 text-center">Partenaires Bronze</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {bronzeSponsors.map((sponsor) => (
                    <a
                      key={sponsor.id}
                      href={sponsor.website_url || undefined}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    >
                      <img
                        src={sponsor.logo_url}
                        alt={sponsor.name}
                        className="w-full h-20 object-contain rounded-md mb-2"
                      />
                      <h4 className="text-sm font-semibold text-gray-900 text-center">{sponsor.name}</h4>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-12 bg-primary-50 border-2 border-primary-200 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Devenez Partenaire</h3>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Soutenez l'Union Sportive Divonnaise et gagnez en visibilité auprès de notre communauté.
              Différentes formules de partenariat sont disponibles selon vos besoins et votre budget.
            </p>
            <a
              href="#contact"
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Nous Contacter
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
