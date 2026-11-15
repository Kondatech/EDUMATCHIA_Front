import { Link, NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, ClipboardList, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { ROUTES } from '@/config/routes.config';

const NAV_ITEMS = [
  { label: 'Tableau de bord', path: ROUTES.ADMIN, icon: LayoutDashboard, end: true },
  { label: 'Tests', path: ROUTES.ADMIN_TESTS, icon: ClipboardList, end: false },
];

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-cream flex">
      <aside className="w-64 shrink-0 bg-white border-r border-gray-200 flex flex-col">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <Link to={ROUTES.ADMIN} className="font-display font-bold text-lg text-gray-800">
            EduMatch <span className="text-emerald-600">Admin</span>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV_ITEMS.map(({ label, path, icon: Icon, end }) => (
            <NavLink
              key={path}
              to={path}
              end={end}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-emerald-50 text-emerald-700'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                )
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-gray-200">
          <Link
            to={ROUTES.HOME}
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition-colors"
          >
            <ExternalLink size={16} />
            Retour au site
          </Link>
        </div>
      </aside>

      <main className="flex-1 min-w-0">
        <Outlet />
      </main>
    </div>
  );
}
