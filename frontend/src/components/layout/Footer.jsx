import { Link } from 'react-router-dom';
import { FiFacebook, FiInstagram, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer id="site-footer" className="bg-secondary-900 text-white mt-20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4 text-white">Ceramio</h3>
            <p className="text-gray-300 text-base leading-relaxed mb-4">
              Votre destination pour l'art de la céramique en Tunisie. Produits artisanaux de qualité et formations professionnelles.
            </p>
            <div className="flex items-center space-x-3 mt-4">
              <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-2xl font-bold">C</span>
              </div>
              <div>
                <p className="text-sm text-gray-400">Qualité Artisanale</p>
                <p className="text-xs text-gray-500">Depuis 2024</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b border-secondary-700 pb-2">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/produits" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center space-x-2 group">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full group-hover:w-2 transition-all"></span>
                  <span>Nos Produits</span>
                </Link>
              </li>
              <li>
                <Link to="/formations" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center space-x-2 group">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full group-hover:w-2 transition-all"></span>
                  <span>Formations</span>
                </Link>
              </li>
              <li>
                <Link to="/a-propos" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center space-x-2 group">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full group-hover:w-2 transition-all"></span>
                  <span>À Propos</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-primary-400 transition-colors flex items-center space-x-2 group">
                  <span className="w-1.5 h-1.5 bg-primary-500 rounded-full group-hover:w-2 transition-all"></span>
                  <span>Contact</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b border-secondary-700 pb-2">Contactez-nous</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 group">
                <div className="mt-1 p-2 bg-secondary-800 rounded-lg group-hover:bg-primary-600 transition-colors">
                  <FiMapPin className="text-primary-400 group-hover:text-white" size={18} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Localisation</p>
                  <span className="text-gray-400 text-sm">Tunisie</span>
                </div>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="mt-1 p-2 bg-secondary-800 rounded-lg group-hover:bg-primary-600 transition-colors">
                  <FiPhone className="text-primary-400 group-hover:text-white" size={18} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Téléphone</p>
                  <a href="tel:+21694693749" className="text-gray-400 text-sm hover:text-primary-400 transition-colors">
                    +216 94 693 749
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3 group">
                <div className="mt-1 p-2 bg-secondary-800 rounded-lg group-hover:bg-primary-600 transition-colors">
                  <FiMail className="text-primary-400 group-hover:text-white" size={18} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Email</p>
                  <a href="mailto:mariembayed2003@gmail.com" className="text-gray-400 text-sm hover:text-primary-400 transition-colors break-all">
                    mariembayed2003@gmail.com
                  </a>
                </div>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white border-b border-secondary-700 pb-2">Restez Connecté</h4>
            <p className="text-gray-400 text-sm mb-4">Suivez-nous sur les réseaux sociaux</p>
            <div className="flex space-x-3 mb-6">
              <a href={import.meta.env.VITE_FACEBOOK_URL || '#'} target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-all hover:scale-110 group">
                <FiFacebook size={20} className="text-gray-300 group-hover:text-white" />
              </a>
              <a href="https://www.instagram.com/ceramio_/?igsh=MWM4dzB4bXQ5aGl5Mg%3D%3D&utm_source=qr#" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-all hover:scale-110 group">
                <FiInstagram size={20} className="text-gray-300 group-hover:text-white" />
              </a>
              <a href="https://wa.me/21694693749?text=Bonjour%20Ceramio" target="_blank" rel="noopener noreferrer" className="p-3 bg-secondary-800 rounded-lg hover:bg-primary-600 transition-all hover:scale-110 group">
                <FaWhatsapp size={20} className="text-gray-300 group-hover:text-white" />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-white text-sm font-medium mb-2">Horaires d'ouverture</p>
              <p className="text-gray-400 text-sm">Lun - Ven: 9h - 18h</p>
              <p className="text-gray-400 text-sm">Sam: 9h - 13h</p>
            </div>
          </div>
        </div>

        <div className="border-t border-secondary-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} <span className="text-white font-semibold">Ceramio</span>. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <Link to="/mentions-legales" className="hover:text-primary-400 transition-colors">Mentions légales</Link>
              <Link to="/cgv" className="hover:text-primary-400 transition-colors">CGV</Link>
              <Link to="/confidentialite" className="hover:text-primary-400 transition-colors">Confidentialité</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
