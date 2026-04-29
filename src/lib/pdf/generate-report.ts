import jsPDF from 'jspdf';
import type { DomaineResponse } from '@/types/orientation.types';
import type { SerieBac } from '@/types/orientation.types';

interface ReportData {
  serieBac: SerieBac;
  mentionBac: string | null;
  notes: Record<string, number>;
  domaineResult: DomaineResponse;
  filiereResult: string;
}

const MATIERE_LABELS: Record<string, string> = {
  math: 'Mathématiques',
  physique: 'Physique-Chimie',
  svt: 'SVT',
  francais: 'Français',
  anglais: 'Anglais',
  philosophie: 'Philosophie',
  histoire_geo: 'Histoire-Géo',
};

// Couleurs EduMatch
const EMERALD = [5, 150, 105] as const;     // #059669
const GOLD = [217, 119, 6] as const;        // #D97706
const DARK = [31, 41, 55] as const;         // #1F2937
const GRAY = [107, 114, 128] as const;      // #6B7280
const LIGHT_GRAY = [243, 244, 246] as const; // #F3F4F6
const WHITE = [255, 255, 255] as const;

export function generateOrientationPDF(data: ReportData) {
  const { serieBac, mentionBac, notes, domaineResult, filiereResult } = data;
  const doc = new jsPDF('p', 'mm', 'a4');
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;
  let y = 0;

  // ──────────────────────────────────────
  // HEADER — Bandeau vert
  // ──────────────────────────────────────
  doc.setFillColor(...EMERALD);
  doc.rect(0, 0, pageWidth, 48, 'F');

  // Logo text
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(...WHITE);
  doc.text('EduMatch', margin, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text('Plateforme intelligente d\'orientation académique', margin, 28);

  // Date
  const today = new Date().toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  doc.setFontSize(9);
  doc.setTextColor(255, 255, 255);
  doc.text(`Rapport généré le ${today}`, pageWidth - margin, 20, { align: 'right' });

  y = 60;

  // ──────────────────────────────────────
  // TITRE DU RAPPORT
  // ──────────────────────────────────────
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...DARK);
  doc.text('Rapport d\'orientation personnalisé', margin, y);
  y += 12;

  // Ligne séparatrice
  doc.setDrawColor(...EMERALD);
  doc.setLineWidth(0.8);
  doc.line(margin, y, margin + 50, y);
  y += 12;

  // ──────────────────────────────────────
  // SECTION 1 : Profil de l'étudiant
  // ──────────────────────────────────────
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...EMERALD);
  doc.text('1. Profil académique', margin, y);
  y += 9;

  // Tableau profil
  doc.setFillColor(...LIGHT_GRAY);
  doc.roundedRect(margin, y, contentWidth, 28, 3, 3, 'F');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...GRAY);

  // Ligne 1 : Série + Mention
  doc.text('Série du bac :', margin + 5, y + 8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(...DARK);
  doc.text(`Série ${serieBac}`, margin + 40, y + 8);

  if (mentionBac) {
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...GRAY);
    doc.text('Mention :', margin + 80, y + 8);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...DARK);
    doc.text(mentionBac.charAt(0).toUpperCase() + mentionBac.slice(1).replace('_', ' '), margin + 100, y + 8);
  }

  // Ligne 2 : Notes
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...GRAY);
  doc.setFontSize(9);
  const noteEntries = Object.entries(notes).filter(([_, v]) => v > 0);
  const noteText = noteEntries
    .map(([k, v]) => `${MATIERE_LABELS[k] || k}: ${v}/20`)
    .join('  •  ');
  doc.text(noteText, margin + 5, y + 20, { maxWidth: contentWidth - 10 });

  y += 38;

  // ──────────────────────────────────────
  // SECTION 2 : Domaine recommandé
  // ──────────────────────────────────────
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...EMERALD);
  doc.text('2. Domaine recommandé', margin, y);
  y += 10;

  // Card domaine principal
  doc.setFillColor(...EMERALD);
  doc.roundedRect(margin, y, contentWidth, 30, 3, 3, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...WHITE);
  const domaineName = domaineResult.domaine_recommande.charAt(0).toUpperCase() +
    domaineResult.domaine_recommande.slice(1);
  doc.text(domaineName, margin + 8, y + 13);

  const confPercent = `${Math.round(domaineResult.confiance * 100)}% de correspondance`;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(confPercent, margin + 8, y + 23);

  // Badge pourcentage à droite
  doc.setFillColor(...WHITE);
  const pctText = `${Math.round(domaineResult.confiance * 100)}%`;
  doc.roundedRect(pageWidth - margin - 30, y + 6, 25, 18, 3, 3, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...EMERALD);
  doc.text(pctText, pageWidth - margin - 17.5, y + 18, { align: 'center' });

  y += 38;

  // Autres domaines
  if (domaineResult.top3_domaines && domaineResult.top3_domaines.length > 1) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(...GRAY);
    doc.text('Autres domaines possibles :', margin, y);
    y += 7;

    domaineResult.top3_domaines
      .filter((d) => d.domaine !== domaineResult.domaine_recommande)
      .forEach((d) => {
        const pct = Math.round(d.confiance * 100);
        const name = d.domaine.charAt(0).toUpperCase() + d.domaine.slice(1);

        // Barre de fond
        doc.setFillColor(...LIGHT_GRAY);
        doc.roundedRect(margin, y, contentWidth, 8, 2, 2, 'F');

        // Barre de progression
        doc.setFillColor(...GOLD);
        const barWidth = (pct / 100) * contentWidth;
        doc.roundedRect(margin, y, barWidth, 8, 2, 2, 'F');

        // Texte
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(8);
        doc.setTextColor(...DARK);
        doc.text(`${name} — ${pct}%`, margin + 3, y + 5.5);

        y += 12;
      });
  }

  y += 5;

  // ──────────────────────────────────────
  // SECTION 3 : Filières recommandées
  // ──────────────────────────────────────
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...EMERALD);
  doc.text('3. Filières recommandées', margin, y);
  y += 10;

  // Contenu de la recommandation RAG
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(...DARK);

  // Découper le texte en lignes pour ne pas dépasser la page
  const lines = doc.splitTextToSize(filiereResult, contentWidth - 10);
  const lineHeight = 5;
  const pageHeight = doc.internal.pageSize.getHeight();

  // Fond léger
  const blockHeight = Math.min(lines.length * lineHeight + 12, pageHeight - y - 40);
  doc.setFillColor(...LIGHT_GRAY);
  doc.roundedRect(margin, y, contentWidth, blockHeight, 3, 3, 'F');

  // Accent vert à gauche
  doc.setFillColor(...EMERALD);
  doc.rect(margin, y, 3, blockHeight, 'F');

  y += 8;

  for (let i = 0; i < lines.length; i++) {
    if (y > pageHeight - 30) {
      // Nouvelle page si nécessaire
      doc.addPage();
      y = 20;
    }
    doc.text(lines[i], margin + 8, y);
    y += lineHeight;
  }

  y += 15;

  // ──────────────────────────────────────
  // FOOTER — Disclaimer
  // ──────────────────────────────────────
  if (y > pageHeight - 40) {
    doc.addPage();
    y = 20;
  }

  doc.setDrawColor(...LIGHT_GRAY);
  doc.setLineWidth(0.3);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(...GRAY);
  const disclaimer =
    'Ce rapport est généré automatiquement par EduMatch à titre indicatif. ' +
    'Il ne remplace pas l\'avis d\'un conseiller d\'orientation. ' +
    'Nous vous recommandons de discuter de ces résultats avec vos parents, ' +
    'professeurs et conseillers pédagogiques.';
  const disclaimerLines = doc.splitTextToSize(disclaimer, contentWidth);
  doc.text(disclaimerLines, margin, y);
  y += disclaimerLines.length * 4 + 6;

  // Logo footer
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...EMERALD);
  doc.text('EduMatch — Ton orientation intelligente', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...GRAY);
  doc.text('www.edumatch.bf', pageWidth - margin, y, { align: 'right' });

  // ──────────────────────────────────────
  // SAUVEGARDER
  // ──────────────────────────────────────
  const fileName = `EduMatch_Rapport_${serieBac}_${today.replace(/ /g, '_')}.pdf`;
  doc.save(fileName);
}
