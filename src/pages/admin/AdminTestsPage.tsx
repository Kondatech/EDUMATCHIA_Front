import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import TestStatusBadge from '@/components/admin/TestStatusBadge';
import { adminService } from '@/services/admin.service';
import { adminTestDetailPath } from '@/config/routes.config';
import type { OrientationTestRecord, TestStatus, GetTestsParams } from '@/types/admin.types';
import type { SerieBac } from '@/types/orientation.types';

const PAGE_SIZE = 10;
const SERIES: SerieBac[] = ['A4', 'C', 'D', 'F', 'G'];

export default function AdminTestsPage() {
  const [tests, setTests] = useState<OrientationTestRecord[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<TestStatus | 'all'>('all');
  const [serieBac, setSerieBac] = useState<SerieBac | 'all'>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);

    const params: GetTestsParams = { search, status, serieBac, page, pageSize: PAGE_SIZE };
    adminService.getTests(params).then((result) => {
      if (cancelled) return;
      setTests(result.data);
      setTotal(result.total);
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [search, status, serieBac, page]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-6">
        <h1 className="font-display text-2xl font-bold text-gray-800">Tests d'orientation</h1>
        <p className="text-gray-500 mt-1">{total} test{total > 1 ? 's' : ''} au total.</p>
      </header>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Rechercher par nom ou email…"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
          />
        </div>

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as TestStatus | 'all');
            setPage(1);
          }}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">Tous les statuts</option>
          <option value="completed">Terminé</option>
          <option value="in_progress">En cours</option>
          <option value="abandoned">Abandonné</option>
        </select>

        <select
          value={serieBac}
          onChange={(e) => {
            setSerieBac(e.target.value as SerieBac | 'all');
            setPage(1);
          }}
          className="px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="all">Toutes les séries</option>
          {SERIES.map((s) => (
            <option key={s} value={s}>
              Série {s}
            </option>
          ))}
        </select>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">
                <th className="px-5 py-3">Candidat</th>
                <th className="px-5 py-3">Série</th>
                <th className="px-5 py-3">Domaine recommandé</th>
                <th className="px-5 py-3">Confiance</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-gray-400">
                    Chargement…
                  </td>
                </tr>
              )}

              {!isLoading && tests.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-8 text-center text-gray-400">
                    Aucun test ne correspond à ces filtres.
                  </td>
                </tr>
              )}

              {!isLoading &&
                tests.map((test) => (
                  <tr key={test.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3">
                      <Link to={adminTestDetailPath(test.id)} className="font-medium text-gray-800 hover:text-emerald-600">
                        {test.userName}
                      </Link>
                      <p className="text-xs text-gray-500">{test.userEmail}</p>
                    </td>
                    <td className="px-5 py-3 text-gray-600">{test.serieBac}</td>
                    <td className="px-5 py-3 text-gray-600">{test.domaineRecommande ?? '—'}</td>
                    <td className="px-5 py-3 text-gray-600">
                      {test.confiance !== null ? `${Math.round(test.confiance * 100)}%` : '—'}
                    </td>
                    <td className="px-5 py-3">
                      <TestStatusBadge status={test.status} />
                    </td>
                    <td className="px-5 py-3 text-gray-500">
                      {new Date(test.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-5 py-3 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            Page {page} sur {totalPages}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="p-2 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}
