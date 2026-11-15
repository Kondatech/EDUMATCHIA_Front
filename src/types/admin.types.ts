import type { SerieBac } from './orientation.types';

export type TestStatus = 'completed' | 'in_progress' | 'abandoned';

export interface OrientationTestRecord {
  id: string;
  userName: string;
  userEmail: string;
  serieBac: SerieBac;
  mentionBac: string | null;
  notes: Record<string, number>;
  domaineRecommande: string | null;
  confiance: number | null;
  filiereRecommandee: string | null;
  reponsesQuestionnaire: { question: string; reponse: string }[];
  status: TestStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AdminStats {
  totalTests: number;
  completedTests: number;
  inProgressTests: number;
  abandonedTests: number;
  testsToday: number;
  avgConfiance: number;
  topDomaines: { domaine: string; count: number }[];
}

export interface GetTestsParams {
  search?: string;
  status?: TestStatus | 'all';
  serieBac?: SerieBac | 'all';
  page?: number;
  pageSize?: number;
}

export interface GetTestsResult {
  data: OrientationTestRecord[];
  total: number;
  page: number;
  pageSize: number;
}
