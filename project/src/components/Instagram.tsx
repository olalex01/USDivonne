import { Instagram as InstagramIcon } from 'lucide-react';

export default function Instagram() {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <InstagramIcon className="text-pink-600" size={40} strokeWidth={1.5} />
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Suivez-nous sur Instagram
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Restez connectés avec les moments forts du club
          </p>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl shadow-lg overflow-hidden p-8">
          <div className="text-center mb-8">
            <a
              href="https://www.instagram.com/us.divonne/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-full font-semibold hover:from-pink-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              <InstagramIcon size={24} />
              <span>@us.divonne</span>
            </a>
          </div>

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <iframe
              src="https://www.instagram.com/us.divonne/embed"
              className="w-full h-[600px] border-0"
              title="Instagram US Divonne"
              loading="lazy"
              allowFullScreen
            />
          </div>

          <div className="mt-6 text-center">
            <p className="text-gray-600 text-sm">
              Suivez{' '}
              <a
                href="https://www.instagram.com/us.divonne/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 hover:text-pink-700 font-medium"
              >
                @us.divonne
              </a>
              {' '}pour ne rien manquer de l'actualité du club
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
