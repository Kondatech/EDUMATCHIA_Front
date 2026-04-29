import { useState } from 'react';
import { Download, Loader2, CheckCircle2 } from 'lucide-react';
import { useOrientationStore } from '@/stores/orientation.store';
import { generateOrientationPDF } from '@/lib/pdf/generate-report';
import Button from '@/components/ui/Button';

export default function ExportPDFButton() {
  const { serieBac, mentionBac, notes, domaineResult, filiereResult } =
    useOrientationStore();

  const [status, setStatus] = useState<'idle' | 'generating' | 'done'>('idle');

  const handleExport = async () => {
    if (!serieBac || !domaineResult || !filiereResult) return;

    setStatus('generating');

    // Petit délai pour laisser le UI montrer le loading
    await new Promise((r) => setTimeout(r, 500));

    try {
      generateOrientationPDF({
        serieBac,
        mentionBac,
        notes,
        domaineResult,
        filiereResult,
      });
      setStatus('done');

      // Reset après 3s
      setTimeout(() => setStatus('idle'), 3000);
    } catch (err) {
      console.error('Erreur PDF:', err);
      setStatus('idle');
    }
  };

  const isReady = serieBac && domaineResult && filiereResult;

  if (!isReady) return null;

  return (
    <Button
      onClick={handleExport}
      variant="outline"
      disabled={status === 'generating'}
      className={`transition-all duration-300 ${
        status === 'done'
          ? '!border-emerald-500 !text-emerald-600 !bg-emerald-50'
          : ''
      }`}
    >
      {status === 'idle' && (
        <>
          <Download size={16} />
          Télécharger le PDF
        </>
      )}
      {status === 'generating' && (
        <>
          <Loader2 size={16} className="animate-spin" />
          Génération...
        </>
      )}
      {status === 'done' && (
        <>
          <CheckCircle2 size={16} />
          PDF téléchargé !
        </>
      )}
    </Button>
  );
}
