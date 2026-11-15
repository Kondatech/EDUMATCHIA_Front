import type { SerieBac } from '@/types/orientation.types';
import type {
  AdminStats,
  GetTestsParams,
  GetTestsResult,
  OrientationTestRecord,
  TestStatus,
} from '@/types/admin.types';

// ═══════════════════════════════════════════════════════════════
// ⚠️ DONNÉES MOCK — à remplacer par de vrais appels `apiClient`
// vers le backend admin une fois ses routes prêtes.
// Le contrat (types, pagination, filtres) est déjà posé pour que
// le branchement se limite à remplacer le corps de ces fonctions.
// ═══════════════════════════════════════════════════════════════

const DOMAINES = ['Informatique', 'Santé', 'Ingénierie', 'Économie', 'Droit', 'Arts'];
const SERIES: SerieBac[] = ['A4', 'C', 'D', 'F', 'G'];
const STATUSES: TestStatus[] = ['completed', 'completed', 'completed', 'in_progress', 'abandoned'];
const PRENOMS = ['Awa', 'Kouassi', 'Fatou', 'Yao', 'Aminata', 'Ibrahim', 'Adjoua', 'Moussa', 'Nadège', 'Sekou'];
const NOMS = ['Traoré', 'Kouadio', 'Diallo', 'Koffi', 'Bamba', 'Ouattara', "N'Guessan", 'Coulibaly'];

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

function generateMockTests(count: number): OrientationTestRecord[] {
  const rand = seededRandom(42);
  const now = new Date('2026-08-26T09:00:00Z').getTime();

  return Array.from({ length: count }, (_, i) => {
    const prenom = PRENOMS[Math.floor(rand() * PRENOMS.length)];
    const nom = NOMS[Math.floor(rand() * NOMS.length)];
    const status = STATUSES[Math.floor(rand() * STATUSES.length)];
    const serieBac = SERIES[Math.floor(rand() * SERIES.length)];
    const domaine = DOMAINES[Math.floor(rand() * DOMAINES.length)];
    const createdAt = new Date(now - Math.floor(rand() * 30) * 86400000 - Math.floor(rand() * 86400000));
    const isCompleted = status === 'completed';

    return {
      id: `test-${i + 1}`,
      userName: `${prenom} ${nom}`,
      userEmail: `${prenom}.${nom}`.toLowerCase().replace(/'/g, '') + '@exemple.com',
      serieBac,
      mentionBac: rand() > 0.3 ? ['Passable', 'Assez Bien', 'Bien', 'Très Bien'][Math.floor(rand() * 4)] : null,
      notes: {
        math: Math.round(rand() * 20),
        physique: Math.round(rand() * 20),
        francais: Math.round(rand() * 20),
      },
      domaineRecommande: status !== 'abandoned' ? domaine : null,
      confiance: status !== 'abandoned' ? Math.round((0.6 + rand() * 0.4) * 100) / 100 : null,
      filiereRecommandee: isCompleted ? `Licence en ${domaine}` : null,
      reponsesQuestionnaire: isCompleted
        ? [
            { question: "Préférez-vous travailler en équipe ou seul ?", reponse: rand() > 0.5 ? 'Équipe' : 'Seul' },
            { question: 'Êtes-vous attiré par la recherche ?', reponse: rand() > 0.5 ? 'Oui' : 'Non' },
          ]
        : [],
      status,
      createdAt: createdAt.toISOString(),
      updatedAt: createdAt.toISOString(),
    };
  });
}

const MOCK_TESTS = generateMockTests(47);

function simulateLatency<T>(value: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const adminService = {
  /**
   * TODO: remplacer par GET /admin/stats
   */
  getStats: async (): Promise<AdminStats> => {
    const completedTests = MOCK_TESTS.filter((t) => t.status === 'completed').length;
    const inProgressTests = MOCK_TESTS.filter((t) => t.status === 'in_progress').length;
    const abandonedTests = MOCK_TESTS.filter((t) => t.status === 'abandoned').length;
    const today = new Date('2026-08-26').toDateString();
    const testsToday = MOCK_TESTS.filter((t) => new Date(t.createdAt).toDateString() === today).length;

    const withConfiance = MOCK_TESTS.filter((t) => t.confiance !== null);
    const avgConfiance = withConfiance.length
      ? withConfiance.reduce((sum, t) => sum + (t.confiance ?? 0), 0) / withConfiance.length
      : 0;

    const domaineCounts = new Map<string, number>();
    MOCK_TESTS.forEach((t) => {
      if (!t.domaineRecommande) return;
      domaineCounts.set(t.domaineRecommande, (domaineCounts.get(t.domaineRecommande) ?? 0) + 1);
    });
    const topDomaines = [...domaineCounts.entries()]
      .map(([domaine, count]) => ({ domaine, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    return simulateLatency({
      totalTests: MOCK_TESTS.length,
      completedTests,
      inProgressTests,
      abandonedTests,
      testsToday,
      avgConfiance: Math.round(avgConfiance * 100) / 100,
      topDomaines,
    });
  },

  /**
   * TODO: remplacer par GET /admin/tests?search=&status=&serieBac=&page=&pageSize=
   */
  getTests: async (params: GetTestsParams = {}): Promise<GetTestsResult> => {
    const { search = '', status = 'all', serieBac = 'all', page = 1, pageSize = 10 } = params;

    let filtered = MOCK_TESTS;

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      filtered = filtered.filter(
        (t) => t.userName.toLowerCase().includes(q) || t.userEmail.toLowerCase().includes(q)
      );
    }
    if (status !== 'all') {
      filtered = filtered.filter((t) => t.status === status);
    }
    if (serieBac !== 'all') {
      filtered = filtered.filter((t) => t.serieBac === serieBac);
    }

    filtered = [...filtered].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);

    return simulateLatency({ data, total, page, pageSize });
  },

  /**
   * TODO: remplacer par GET /admin/tests/{id}
   */
  getTestById: async (id: string): Promise<OrientationTestRecord | null> => {
    return simulateLatency(MOCK_TESTS.find((t) => t.id === id) ?? null);
  },
};
