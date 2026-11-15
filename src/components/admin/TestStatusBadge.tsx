import Badge from '@/components/ui/Badge';
import type { TestStatus } from '@/types/admin.types';

const STATUS_CONFIG: Record<TestStatus, { label: string; variant: 'emerald' | 'gold' | 'gray' }> = {
  completed: { label: 'Terminé', variant: 'emerald' },
  in_progress: { label: 'En cours', variant: 'gold' },
  abandoned: { label: 'Abandonné', variant: 'gray' },
};

export default function TestStatusBadge({ status }: { status: TestStatus }) {
  const { label, variant } = STATUS_CONFIG[status];
  return <Badge variant={variant}>{label}</Badge>;
}
