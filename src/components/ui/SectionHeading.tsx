import Badge from './Badge';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  center = true,
}: SectionHeadingProps) {
  return (
    <div className={`mb-14 ${center ? 'text-center' : ''}`}>
      {badge && (
        <Badge className="mb-4">{badge}</Badge>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-800 leading-tight">
        {title}{' '}
        {highlight && <span className="text-emerald-600">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-3 text-gray-500 text-base md:text-lg max-w-xl leading-relaxed mx-auto">
          {subtitle}
        </p>
      )}
    </div>
  );
}
