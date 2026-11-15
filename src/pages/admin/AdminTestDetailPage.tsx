import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Card from '@/components/ui/Card';
import TestStatusBadge from '@/components/admin/TestStatusBadge';
import { adminService } from '@/services/admin.service';
import { ROUTES } from '@/config/routes.config';
import type { OrientationTestRecord } from '@/types/admin.types';

export default function AdminTestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [test, setTest] = useState<OrientationTestRecord | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setIsLoading(true);

    adminService.getTestById(id).then((result) => {
      if (cancelled) return;
      if (!result) {
        setNotFound(true);
      } else {
        setTest(result);
      }
      setIsLoading(false);
    });

    return () => {
      cancelled = true;
    };
  }, [id]);

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <Link
        to={ROUTES.ADMIN_TESTS}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-emerald-600 mb-6"
      >
        <ArrowLeft size={16} />
        Retour aux tests
      </Link>

      {isLoading && <div className="text-gray-400 text-sm">Chargement…</div>}

      {!isLoading && notFound && (
        <Card>
          <p className="text-gray-500">Ce test est introuvable.</p>
        </Card>
      )}

      {!isLoading && test && (
        <>
          <header className="flex items-start justify-between mb-6">
            <div>
              <h1 className="font-display text-2xl font-bold text-gray-800">{test.userName}</h1>
              <p className="text-gray-500 mt-1">{test.userEmail}</p>
            </div>
            <TestStatusBadge status={test.status} />
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h2 className="font-display font-bold text-gray-800 mb-4">Profil scolaire</h2>
              <dl className="space-y-2 text-sm">
                <Row label="Série du BAC" value={test.serieBac} />
                <Row label="Mention" value={test.mentionBac ?? '—'} />
                {Object.entries(test.notes).map(([matiere, note]) => (
                  <Row key={matiere} label={`Note — ${matiere}`} value={`${note}/20`} />
                ))}
              </dl>
            </Card>

            <Card>
              <h2 className="font-display font-bold text-gray-800 mb-4">Résultat</h2>
              <dl className="space-y-2 text-sm">
                <Row label="Domaine recommandé" value={test.domaineRecommande ?? '—'} />
                <Row
                  label="Confiance"
                  value={test.confiance !== null ? `${Math.round(test.confiance * 100)}%` : '—'}
                />
                <Row label="Filière recommandée" value={test.filiereRecommandee ?? '—'} />
                <Row label="Date" value={new Date(test.createdAt).toLocaleString('fr-FR')} />
              </dl>
            </Card>
          </div>

          {test.reponsesQuestionnaire.length > 0 && (
            <Card className="mt-6">
              <h2 className="font-display font-bold text-gray-800 mb-4">Réponses au questionnaire</h2>
              <div className="divide-y divide-gray-100">
                {test.reponsesQuestionnaire.map((r, i) => (
                  <div key={i} className="py-3">
                    <p className="text-sm text-gray-500">{r.question}</p>
                    <p className="text-sm font-medium text-gray-800 mt-0.5">{r.reponse}</p>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="text-gray-500">{label}</dt>
      <dd className="font-medium text-gray-800 text-right">{value}</dd>
    </div>
  );
}
