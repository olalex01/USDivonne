import { Mail, Phone, MapPin, Send, Users, GraduationCap, Handshake, ChevronRight, Check } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [selectedCategory, setSelectedCategory] = useState<'player' | 'coach' | 'sponsor' | 'contact' | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const categories = [
    {
      id: 'player' as const,
      title: 'Joueurs',
      icon: Users,
      description: 'Rejoignez notre équipe et participez aux compétitions',
      color: 'primary',
      benefits: [
        'Entraînements de qualité avec des professionnels',
        'Participation aux championnats régionaux',
        'Équipements fournis par le club',
        'Suivi médical et préparation physique',
        'Ambiance conviviale et esprit d\'équipe',
      ],
    },
    {
      id: 'coach' as const,
      title: 'Éducateurs',
      icon: GraduationCap,
      description: 'Transmettez votre passion et formez les talents de demain',
      color: 'blue',
      benefits: [
        'Formations continues et certifications',
        'Matériel pédagogique moderne',
        'Équipe d\'éducateurs expérimentés',
        'Installations sportives de qualité',
        'Rémunération selon qualifications',
      ],
    },
    {
      id: 'sponsor' as const,
      title: 'Sponsors',
      icon: Handshake,
      description: 'Soutenez le club et gagnez en visibilité',
      color: 'orange',
      benefits: [
        'Visibilité sur nos supports de communication',
        'Logo sur les équipements et au stade',
        'Places VIP pour tous les matchs à domicile',
        'Mentions sur nos réseaux sociaux',
        'Partenariat personnalisé selon vos besoins',
      ],
    },
    {
      id: 'contact' as const,
      title: 'Contact Général',
      icon: Mail,
      description: 'Pour toute autre demande d\'information',
      color: 'slate',
      benefits: [],
    },
  ];

  const colorClasses: Record<string, { bg: string; text: string; hover: string; border: string; lightBg: string }> = {
    primary: {
      bg: 'bg-primary-600',
      text: 'text-primary-600',
      hover: 'hover:bg-primary-700',
      border: 'border-primary-600',
      lightBg: 'bg-primary-50',
    },
    blue: {
      bg: 'bg-blue-600',
      text: 'text-blue-600',
      hover: 'hover:bg-blue-700',
      border: 'border-blue-600',
      lightBg: 'bg-blue-50',
    },
    orange: {
      bg: 'bg-orange-600',
      text: 'text-orange-600',
      hover: 'hover:bg-orange-700',
      border: 'border-orange-600',
      lightBg: 'bg-orange-50',
    },
    slate: {
      bg: 'bg-gray-600',
      text: 'text-gray-600',
      hover: 'hover:bg-gray-700',
      border: 'border-gray-600',
      lightBg: 'bg-gray-50',
    },
  };

  return (
    <div id="contact" className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nous Rejoindre</h2>
          <p className="text-lg text-gray-600">
            Faites partie de l'aventure Union Sportive Divonnaise ou contactez-nous pour toute question
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {categories.map((category) => {
            const Icon = category.icon;
            const colors = colorClasses[category.color];
            const isSelected = selectedCategory === category.id;

            return (
              <div
                key={category.id}
                className={`bg-white rounded-2xl p-6 transition-all duration-300 cursor-pointer border-2 ${
                  isSelected
                    ? `${colors.border} shadow-xl scale-105`
                    : 'border-transparent hover:border-gray-200 hover:shadow-lg'
                }`}
                onClick={() => setSelectedCategory(category.id)}
              >
                <div className={`${colors.lightBg} w-14 h-14 rounded-2xl flex items-center justify-center mb-4`}>
                  <Icon className={`w-7 h-7 ${colors.text}`} />
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{category.description}</p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategory(category.id);
                    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`w-full ${colors.bg} ${colors.hover} text-white px-4 py-2 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-sm`}
                >
                  Sélectionner
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <Phone className="text-primary-600" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Téléphone</h3>
            <p className="text-gray-600">04 50 99 14 79</p>
            <p className="text-gray-600 mt-1">06 66 16 24 48</p>
            <p className="text-sm text-gray-500 mt-2">Lun - Ven: 9h - 18h</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Mail className="text-blue-600" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-600">usdfoot@gmail.com</p>
            <p className="text-sm text-gray-500 mt-1">Réponse sous 24h</p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <MapPin className="text-amber-600" size={28} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Adresse</h3>
            <p className="text-gray-600">380 avenue du Crêt d'Eau</p>
            <p className="text-sm text-gray-500 mt-1">01220 Divonne-les-Bains</p>
          </div>
        </div>

        {selectedCategory && (
          <div id="contact-form" className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
            {(() => {
              const category = categories.find((c) => c.id === selectedCategory);
              if (!category) return null;

              const Icon = category.icon;
              const colors = colorClasses[category.color];

              return (
                <div>
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`${colors.lightBg} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                      <Icon className={`w-8 h-8 ${colors.text}`} />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-900">{category.title}</h2>
                      <p className="text-gray-600">{category.description}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    {category.benefits.length > 0 && (
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Avantages</h3>
                        <ul className="space-y-3">
                          {category.benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <div className={`${colors.bg} rounded-full p-1 mt-0.5`}>
                                <Check className="w-4 h-4 text-white" />
                              </div>
                              <span className="text-gray-700">{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className={category.benefits.length > 0 ? '' : 'md:col-span-2'}>
                      <div className={`${colors.lightBg} rounded-xl p-6`}>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                          {category.id === 'contact' ? 'Formulaire de contact' : 'Formulaire de candidature'}
                        </h3>

                        {status === 'success' && (
                          <div className="mb-6 p-4 bg-primary-50 border border-primary-200 rounded-xl text-primary-700">
                            Merci ! Votre message a été envoyé avec succès.
                          </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Nom complet
                            </label>
                            <input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                              placeholder="Votre nom"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Email
                            </label>
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              required
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                              placeholder="votre@email.com"
                            />
                          </div>

                          {category.id === 'contact' && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Sujet
                              </label>
                              <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                placeholder="Objet de votre message"
                              />
                            </div>
                          )}

                          {category.id !== 'contact' && (
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Téléphone
                              </label>
                              <input
                                type="tel"
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                placeholder="+33 6 12 34 56 78"
                              />
                            </div>
                          )}

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Message
                            </label>
                            <textarea
                              name="message"
                              value={formData.message}
                              onChange={handleChange}
                              required
                              rows={4}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                              placeholder={category.id === 'contact' ? 'Votre message...' : 'Parlez-nous de votre motivation...'}
                            />
                          </div>

                          <button
                            type="submit"
                            className={`w-full ${colors.bg} ${colors.hover} text-white px-6 py-4 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg`}
                          >
                            <Send className="w-5 h-5" />
                            {category.id === 'contact' ? 'Envoyer le message' : 'Envoyer ma candidature'}
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>

                  <div className={`${colors.lightBg} rounded-xl p-6 border-l-4 ${colors.border} mt-8`}>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">
                      Prochaine étape
                    </h3>
                    <p className="text-gray-700">
                      Après réception de votre {category.id === 'contact' ? 'message' : 'candidature'}, notre équipe vous contactera sous 48 heures pour {category.id === 'contact' ? 'répondre à vos questions' : 'discuter des prochaines étapes'}.
                    </p>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {!selectedCategory && (
          <div className="bg-white rounded-2xl shadow-md overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2731.976498!2d6.137665!3d46.356505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x478c66c7b0c7b0c7%3A0x7b0c7b0c7b0c7b0c!2s380%20Av.%20du%20Cr%C3%AAt%20d'Eau%2C%2001220%20Divonne-les-Bains!5e0!3m2!1sfr!2sfr!4v1710682000000!5m2!1sfr!2sfr"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '500px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localisation du club"
            />
          </div>
        )}
      </div>
    </div>
  );
}
