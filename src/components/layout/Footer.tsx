import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { ROUTES } from '@/config/routes.config';

export default function Footer() {
  return (
    <footer className="bg-gray-800 pt-12 pb-8 px-5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white">
                <GraduationCap size={20} />
              </div>
              <span className="font-display font-bold text-lg text-white">EduMatch</span>
            </div>
            <p className="text-sm text-white/40 leading-relaxed">
              Plateforme intelligente d'orientation académique pour les bacheliers burkinabè.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-3">Navigation</h4>
            {[
              { label: 'Accueil', path: ROUTES.HOME },
              { label: 'Orientation', path: ROUTES.ORIENTATION },
              { label: 'Guide', path: ROUTES.GUIDE },
              { label: 'À propos', path: ROUTES.ABOUT },
            ].map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-sm text-white/40 hover:text-emerald-400 transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Ressources */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-3">Ressources</h4>
            {['Comment ça marche', 'FAQ', 'Universités', 'Séries du bac'].map((item) => (
              <span key={item} className="block text-sm text-white/40 py-1">{item}</span>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-semibold text-white/70 uppercase tracking-wider mb-3">Contact</h4>
            <p className="text-sm text-white/40 leading-relaxed">
              Ouagadougou, Burkina Faso<br />
              contact@edumatch.bf
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-xs text-white/25">&copy; 2026 EduMatch — Tous droits réservés</span>
          <span className="text-xs text-white/25">Propulsé par l'IA pour l'éducation</span>
        </div>
      </div>
    </footer>
  );
}
