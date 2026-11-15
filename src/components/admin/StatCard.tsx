import type { LucideIcon } from 'lucide-react';
import Card from '@/components/ui/Card';
import { cn } from '@/lib/utils/cn';

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  tone?: 'emerald' | 'gold' | 'gray';
}

const TONES = {
  emerald: 'bg-emerald-50 text-emerald-600',
  gold: 'bg-gold-50 text-gold-600',
  gray: 'bg-gray-100 text-gray-600',
};

export default function StatCard({ label, value, icon: Icon, tone = 'emerald' }: StatCardProps) {
  return (
    <Card className="flex items-center gap-4">
      <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center shrink-0', TONES[tone])}>
        <Icon size={20} />
      </div>
      <div className="min-w-0">
        <p className="text-2xl font-bold text-gray-800 leading-tight">{value}</p>
        <p className="text-sm text-gray-500 truncate">{label}</p>
      </div>
    </Card>
  );
}
