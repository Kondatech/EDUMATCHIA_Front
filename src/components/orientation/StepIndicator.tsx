import { Check } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import type { OrientationStep } from '@/types/orientation.types';

interface StepIndicatorProps {
  currentStep: OrientationStep;
}

const STEPS = [
  { step: 1 as OrientationStep, label: 'Profil académique' },
  { step: 2 as OrientationStep, label: 'Questionnaire' },
  { step: 3 as OrientationStep, label: 'Résultats' },
];

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full max-w-2xl mx-auto py-8">
      <div className="flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200" />

        {/* Progress line */}
        <div
          className="absolute top-5 left-0 h-0.5 bg-emerald-500 transition-all duration-500 ease-out"
          style={{
            width:
              currentStep === 1
                ? '0%'
                : currentStep === 2
                ? '50%'
                : '100%',
          }}
        />

        {STEPS.map(({ step, label }) => {
          const isCompleted = currentStep > step;
          const isActive = currentStep === step;
          const isPending = currentStep < step;

          return (
            <div key={step} className="relative flex flex-col items-center z-10">
              {/* Circle */}
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 border-2',
                  isCompleted &&
                    'bg-emerald-600 border-emerald-600 text-white',
                  isActive &&
                    'bg-white border-emerald-600 text-emerald-600 shadow-emerald scale-110',
                  isPending &&
                    'bg-white border-gray-200 text-gray-400'
                )}
              >
                {isCompleted ? <Check size={18} strokeWidth={3} /> : step}
              </div>

              {/* Label */}
              <span
                className={cn(
                  'mt-2.5 text-xs font-medium whitespace-nowrap transition-colors',
                  isCompleted && 'text-emerald-600',
                  isActive && 'text-emerald-600 font-semibold',
                  isPending && 'text-gray-400'
                )}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
