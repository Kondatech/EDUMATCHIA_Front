import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/config/routes.config';

export default function NotFoundPage() {
  return (
    <div className="pt-20 min-h-screen bg-cream flex items-center justify-center px-5">
      <div className="text-center">
        <span className="font-display text-8xl font-bold text-emerald-200">404</span>
        <h1 className="mt-4 font-display text-2xl font-bold text-gray-800">
          Page introuvable
        </h1>
        <p className="mt-2 text-gray-500">
          La page que tu cherches n'existe pas ou a été déplacée.
        </p>
        <Link to={ROUTES.HOME} className="inline-block mt-8">
          <Button>
            <Home size={16} />
            Retour à l'accueil
          </Button>
        </Link>
      </div>
    </div>
  );
}
