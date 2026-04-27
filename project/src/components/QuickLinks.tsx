import { Users, Trophy, Calendar, MessageCircle } from 'lucide-react';

const links = [
  {
    title: 'Nos Équipes',
    description: 'Découvrez toutes nos équipes et leurs encadrants',
    icon: Users,
    section: 'team',
    image: 'https://images.pexels.com/photos/274422/pexels-photo-274422.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-blue-600 to-blue-700',
  },
  {
    title: 'Le Club',
    description: 'Notre histoire, nos valeurs et notre vision',
    icon: Trophy,
    section: 'club',
    image: 'https://images.pexels.com/photos/399187/pexels-photo-399187.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-blue-600 to-blue-700',
  },
  {
    title: 'Actualités',
    description: 'Suivez toute l\'actualité du club',
    icon: Calendar,
    section: 'news',
    image: 'https://images.pexels.com/photos/1171084/pexels-photo-1171084.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-blue-600 to-blue-700',
  },
  {
    title: 'Contact',
    description: 'Rejoignez-nous ou contactez-nous',
    icon: MessageCircle,
    section: 'contact',
    image: 'https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg?auto=compress&cs=tinysrgb&w=800',
    gradient: 'from-blue-600 to-blue-700',
  },
];

export default function QuickLinks() {
  const handleNavigate = (section: string) => {
    window.dispatchEvent(new CustomEvent('navigate', { detail: section }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Découvrez le Club</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explorez toutes les sections de notre club et rejoignez notre communauté
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.section}
                onClick={() => handleNavigate(link.section)}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="relative h-64">
                  <img
                    src={link.image}
                    alt={link.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-b ${link.gradient} opacity-80 group-hover:opacity-90 transition-opacity`} />

                  <div className="relative h-full flex flex-col justify-end p-6 text-white">
                    <div className="mb-4">
                      <Icon size={40} strokeWidth={1.5} className="text-primary-400" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{link.title}</h3>
                    <p className="text-sm text-gray-100 mb-4">{link.description}</p>

                    <div className="flex items-center gap-2 text-primary-400 font-semibold group-hover:gap-4 transition-all">
                      <span>En savoir plus</span>
                      <svg
                        className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
