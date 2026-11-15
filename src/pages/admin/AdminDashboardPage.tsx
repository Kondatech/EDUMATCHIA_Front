import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, CheckCircle2, Clock, TrendingUp, Activity } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import StatCard from '@/components/admin/StatCard';
import TestStatusBadge from '@/components/admin/TestStatusBadge';
import { adminService } from '@/services/admin.service';
import { orientationService } from '@/services/orientation.service';
import { adminTestDetailPath, ROUTES } from '@/config/routes.config';
import type { AdminStats, OrientationTestRecord } from '@/types/admin.types';
import type { HealthResponse } from '@/types/orientation.types';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentTests, setRecentTests] = useState<OrientationTestRecord[]>([]);
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [healthError, setHealthError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [statsResult, testsResult] = await Promise.all([
        adminService.getStats(),
        adminService.getTests({ pageSize: 5 }),
      ]);
      if (cancelled) return;
      setStats(statsResult);
      setRecentTests(testsResult.data);
      setIsLoading(false);

      // Statut du backend ML — vrai appel, indépendant du reste (mock)
      try {
        const healthResult = await orientationService.checkHealth();
        if (!cancelled) setHealth(healthResult);
      } catch {
        if (!cancelled) setHealthError(true);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-8">
        <h1 className="font-display text-2xl font-bold text-gray-800">Tableau de bord</h1>
        <p className="text-gray-500 mt-1">Vue d'ensemble des tests d'orientation.</p>
      </header>

      {isLoading || !stats ? (
        <div className="text-gray-400 text-sm">Chargement…</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard label="Tests au total" value={stats.totalTests} icon={ClipboardList} tone="emerald" />
            <StatCard label="Tests terminés" value={stats.completedTests} icon={CheckCircle2} tone="emerald" />
            <StatCard label="En cours" value={stats.inProgressTests} icon={Clock} tone="gold" />
            <StatCard
              label="Confiance moyenne"
              value={`${Math.round(stats.avgConfiance * 100)}%`}
              icon={TrendingUp}
              tone="gray"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-gray-800">Tests récents</h2>
                <Link to={ROUTES.ADMIN_TESTS} className="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                  Voir tout →
                </Link>
              </div>
              <div className="divide-y divide-gray-100">
                {recentTests.map((test) => (
                  <Link
                    key={test.id}
                    to={adminTestDetailPath(test.id)}
                    className="flex items-center justify-between py-3 hover:bg-gray-50 -mx-2 px-2 rounded-lg transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{test.userName}</p>
                      <p className="text-xs text-gray-500">
                        Série {test.serieBac} · {new Date(test.createdAt).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <TestStatusBadge status={test.status} />
                  </Link>
                ))}
              </div>
            </Card>

            <Card>
              <div className="flex items-center gap-2 mb-4">
                <Activity size={18} className="text-emerald-600" />
                <h2 className="font-display font-bold text-gray-800">Statut backend ML</h2>
              </div>

              {healthError && (
                <p className="text-sm text-gray-500">
                  Backend injoignable pour le moment.
                </p>
              )}

              {!healthError && !health && <p className="text-sm text-gray-400">Vérification…</p>}

              {health && (
                <div className="space-y-3">
                  <Badge variant={health.status === 'ok' ? 'emerald' : 'gold'}>{health.status}</Badge>
                  <div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">
                      Modèles disponibles
                    </p>
                    <div className="space-y-1">
                      {Object.entries(health.models_available).map(([name, available]) => (
                        <div key={name} className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">{name}</span>
                          <span className={available ? 'text-emerald-600' : 'text-gray-400'}>
                            {available ? '✓' : '—'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-sm pt-2 border-t border-gray-100">
                    <span className="text-gray-600">RAG actif</span>
                    <span className={health.rag_available ? 'text-emerald-600' : 'text-gray-400'}>
                      {health.rag_available ? 'Oui' : 'Non'}
                    </span>
                  </div>
                </div>
              )}
            </Card>
          </div>

          <Card className="mt-6">
            <h2 className="font-display font-bold text-gray-800 mb-4">Domaines les plus recommandés</h2>
            <div className="space-y-2">
              {stats.topDomaines.map(({ domaine, count }) => {
                const max = stats.topDomaines[0]?.count || 1;
                return (
                  <div key={domaine} className="flex items-center gap-3">
                    <span className="text-sm text-gray-600 w-28 shrink-0 truncate">{domaine}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${(count / max) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700 w-6 text-right">{count}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </>
      )}
    </div>
  );
}
