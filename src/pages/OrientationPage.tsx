import { useState, useEffect } from 'react';
import { useOrientationStore } from '@/stores/orientation.store';
import StepIndicator from '@/components/orientation/StepIndicator';
import ProfileForm from '@/components/orientation/step1-profile/ProfileForm';
import DomainResult from '@/components/orientation/step2-questionnaire/DomainResult';
import Questionnaire from '@/components/orientation/step2-questionnaire/Questionnaire';
import ResultsDashboard from '@/components/orientation/step3-results/ResultsDashboard';

export default function OrientationPage() {
  const { currentStep } = useOrientationStore();
  const [step2Phase, setStep2Phase] = useState<'domain' | 'questions'>('domain');

  // Reset step2Phase quand on revient à l'étape 1 ou 2
  useEffect(() => {
    if (currentStep === 1) {
      setStep2Phase('domain');
    }
    if (currentStep === 2) {
      setStep2Phase('domain');
    }
  }, [currentStep]);

  return (
    <div className="pt-[68px] min-h-screen bg-cream">
      <div className="max-w-5xl mx-auto px-5 py-6">
        <StepIndicator currentStep={currentStep} />
        <div className="pb-16">
          {currentStep === 1 && <ProfileForm />}

          {currentStep === 2 && step2Phase === 'domain' && (
            <DomainResult onStartQuestionnaire={() => setStep2Phase('questions')} />
          )}

          {currentStep === 2 && step2Phase === 'questions' && (
            <Questionnaire onBack={() => setStep2Phase('domain')} />
          )}

          {currentStep === 3 && <ResultsDashboard />}
        </div>
      </div>
    </div>
  );
}
