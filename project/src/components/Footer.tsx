import { Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary-400 text-primary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm0-14c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                </svg>
              </div>
              <span className="text-xl font-bold">Union Sportive Divonnaise</span>
            </div>
            <p className="text-primary-800 leading-relaxed">
              Un club de football passionné et engagé, dédié au développement du sport et des valeurs qui l'accompagnent.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-3">
              <a href="mailto:usdfoot@gmail.com" className="flex items-center gap-2 text-primary-800 hover:text-primary-600 transition-colors">
                <Mail size={18} />
                usdfoot@gmail.com
              </a>
              <div className="flex flex-col gap-2">
                <a href="tel:+33450991479" className="flex items-center gap-2 text-primary-800 hover:text-primary-600 transition-colors">
                  <Phone size={18} />
                  04 50 99 14 79
                </a>
                <a href="tel:+33666162448" className="flex items-center gap-2 text-primary-800 hover:text-primary-600 transition-colors">
                  <Phone size={18} />
                  06 66 16 24 48
                </a>
              </div>
              <div className="flex items-start gap-2 text-primary-800">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>380 avenue du Crêt d'Eau<br />01220 Divonne-les-Bains</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Suivez-nous</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 bg-secondary-500 rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-500 rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-secondary-500 rounded-full flex items-center justify-center hover:bg-primary-600 hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
            </div>

            <div className="mt-6">
              <h4 className="font-semibold mb-2">Horaires</h4>
              <p className="text-primary-800 text-sm">
                Lun - Ven: 9h - 18h
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-500 pt-8 flex justify-between items-center text-primary-800 text-sm">
          <p>&copy; 2026 Union Sportive Divonnaise. Tous droits réservés.</p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent('navigate', { detail: 'admin' }));
            }}
            className="hover:text-primary-600 transition-colors"
          >
            Administration
          </a>
        </div>
      </div>
    </footer>
  );
}
