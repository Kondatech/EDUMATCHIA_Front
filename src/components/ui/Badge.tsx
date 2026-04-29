import { cn } from '@/lib/utils/cn';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'gold' | 'gray';
  className?: string;
}

export default function Badge({ children, variant = 'emerald', className }: BadgeProps) {
  const variants = {
    emerald: 'bg-emerald-50 text-emerald-600',
    gold: 'bg-gold-50 text-gold-600',
    gray: 'bg-gray-100 text-gray-600',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
