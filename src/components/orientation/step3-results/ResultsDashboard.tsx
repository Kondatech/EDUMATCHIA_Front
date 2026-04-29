import { Link } from 'react-router-dom';
import {
  Trophy,
  RotateCcw,
  Home,
  ArrowLeft,
  GraduationCap,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { useOrientationStore } from '@/stores/orientation.store';
import { ROUTES } from '@/config/routes.config';
import Button from '@/components/ui/Button';
import ExportPDFButton from './ExportPDFButton';

/**
 * Convertit le markdown inline en HTML
 * **gras** → <strong>
 * *italique* → <em>
 * Nettoie les astérisques restants
 */
function parseInlineMarkdown(text: string): string {
  let result = text;

  // **gras** → <strong>gras</strong>
  result = result.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-gray-800">$1</strong>');

  // *italique* → <em>italique</em> (seulement si pas déjà dans une balise)
  result = result.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');

  // Nettoyer les astérisques isolés restants (ex: "* texte" déjà traité comme puce)
  // Ne rien faire ici car les puces sont gérées séparément

  return result;
}

/**
 * Transforme le texte brut du RAG en HTML formaté
 * Gère : markdown (**gras**, *italique*), lignes ===, titres, puces, numéros
 */
function formatRAGText(text: string): string {
  const lines = text.split('\n');
  let html = '';
  let inList = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();

    // Ignorer les lignes vides
    if (!line) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      continue;
    }

    // Lignes de séparation === → séparateur propre
    if (/^={3,}$/.test(line) || /^-{3,}$/.test(line)) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      html += '<hr class="my-5 border-gray-200" />';
      continue;
    }

    // Titres markdown ### ou ##
    if (/^#{1,3}\s/.test(line)) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      const titleText = parseInlineMarkdown(line.replace(/^#{1,3}\s*/, '').trim());
      html += `<h4 class="font-display text-base font-bold text-gray-800 mt-6 mb-3 flex items-center gap-2">
        <span class="w-1.5 h-5 bg-emerald-500 rounded-full inline-block"></span>
        ${titleText}
      </h4>`;
      continue;
    }

    // Titres (lignes qui finissent par : et ne commencent pas par * ou chiffre)
    if (
      line.endsWith(':') &&
      !line.startsWith('*') &&
      !line.startsWith('-') &&
      !/^\d+\./.test(line)
    ) {
      if (inList) {
        html += '</ul>';
        inList = false;
      }
      const titleText = parseInlineMarkdown(line.slice(0, -1).trim());
      html += `<h4 class="font-display text-base font-bold text-gray-800 mt-6 mb-3 flex items-center gap-2">
        <span class="w-1.5 h-5 bg-emerald-500 rounded-full inline-block"></span>
        ${titleText}
      </h4>`;
      continue;
    }

    // Puces * ou - (mais PAS **gras**)
    // Une puce commence par * suivi d'un espace, pas par **
    if (/^[\*\-]\s+/.test(line) && !line.startsWith('**')) {
      if (!inList) {
        html += '<ul class="space-y-3 mb-4">';
        inList = true;
      }
      let content = line.replace(/^[\*\-]\s+/, '').trim();
      content = parseInlineMarkdown(content);

      // Format "Nom : Description"
      const colonMatch = content.match(/^(.+?)\s*(?:—|:)\s*(.+)$/);
      if (colonMatch) {
        html += `<li class="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <span class="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
          <div>
            <span class="font-semibold text-gray-800">${colonMatch[1]}</span>
            <span class="text-gray-500"> — ${colonMatch[2]}</span>
          </div>
        </li>`;
      } else {
        html += `<li class="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <span class="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
          <span class="text-gray-700">${content}</span>
        </li>`;
      }
      continue;
    }

    // Listes numérotées (1. 2. 3.)
    if (/^\d+[\.\)]\s/.test(line)) {
      if (!inList) {
        html += '<ul class="space-y-3 mb-4">';
        inList = true;
      }
      const num = line.match(/^(\d+)/)?.[1] || '';
      let content = line.replace(/^\d+[\.\)]\s*/, '').trim();
      content = parseInlineMarkdown(content);

      const colonMatch = content.match(/^(.+?)\s*(?:—|:)\s*(.+)$/);
      if (colonMatch) {
        html += `<li class="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <span class="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">${num}</span>
          <div>
            <span class="font-semibold text-gray-800">${colonMatch[1]}</span>
            <span class="text-gray-500"> — ${colonMatch[2]}</span>
          </div>
        </li>`;
      } else {
        html += `<li class="flex items-start gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <span class="w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">${num}</span>
          <span class="text-gray-700">${content}</span>
        </li>`;
      }
      continue;
    }

    // Texte normal
    if (inList) {
      html += '</ul>';
      inList = false;
    }
    const parsedLine = parseInlineMarkdown(line);
    html += `<p class="text-gray-600 leading-relaxed mb-2">${parsedLine}</p>`;
  }

  if (inList) {
    html += '</ul>';
  }

  return html;
}

export default function ResultsDashboard() {
  const { domaineResult, filiereResult, serieBac, reset, prevStep } =
    useOrientationStore();

  if (!filiereResult || !domaineResult) return null;

  const domaine = domaineResult.domaine_recommande;
  const confidencePercent = Math.round(domaineResult.confiance * 100);
  const formattedHTML = formatRAGText(filiereResult);

  return (
    <div className="max-w-3xl mx-auto">
      {/* ── Header ── */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 text-white mb-4 shadow-emerald">
          <Trophy size={30} />
        </div>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-gray-800">
          Tes filières recommandées
        </h2>
        <p className="mt-2 text-gray-500 text-sm">
          Basé sur ton profil{' '}
          <span className="font-semibold text-emerald-600">série {serieBac}</span> et ton
          domaine{' '}
          <span className="font-semibold text-emerald-600 capitalize">{domaine}</span>{' '}
          ({confidencePercent}% de correspondance).
        </p>
      </div>

      {/* ── Bandeau domaine ── */}
      <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-2xl p-5 mb-6 text-white relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '16px 16px',
          }}
        />
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
              <GraduationCap size={22} />
            </div>
            <div>
              <div className="text-emerald-200 text-xs font-medium">Domaine identifié</div>
              <div className="font-display text-lg font-bold capitalize">{domaine}</div>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-center">
              <div className="text-emerald-200 text-[10px]">Correspondance</div>
              <div className="font-display text-xl font-bold">{confidencePercent}%</div>
            </div>
            <div className="text-center">
              <div className="text-emerald-200 text-[10px]">Série</div>
              <div className="font-display text-xl font-bold">{serieBac}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Recommandation IA — rendu formaté ── */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-soft mb-6">
        <div className="flex items-center gap-2 mb-5">
          <Sparkles size={16} className="text-emerald-600" />
          <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wide">
            Recommandation IA
          </span>
        </div>

        {/* Contenu formaté — plus d'astérisques visibles */}
        <div
          className="text-sm"
          dangerouslySetInnerHTML={{ __html: formattedHTML }}
        />
      </div>

      {/* ── Conseil ── */}
      <div className="bg-gold-50 border border-gold-200 rounded-xl p-4 mb-8">
        <div className="flex gap-3">
          <Lightbulb size={18} className="text-gold-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gold-700 leading-relaxed">
            <strong>Conseil :</strong> Ces recommandations sont générées par notre IA. Nous
            te conseillons d'en discuter avec tes parents, tes professeurs et un conseiller
            d'orientation pour faire le meilleur choix.
          </p>
        </div>
      </div>

      {/* ── Actions ── */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="ghost" onClick={prevStep} className="flex-1">
          <ArrowLeft size={16} />
          Retour
        </Button>
        <ExportPDFButton />
        <Button variant="outline" onClick={reset} className="flex-1">
          <RotateCcw size={16} />
          Nouveau test
        </Button>
        <Link to={ROUTES.HOME} className="flex-1">
          <Button variant="ghost" className="w-full">
            <Home size={16} />
            Accueil
          </Button>
        </Link>
      </div>
    </div>
  );
}
