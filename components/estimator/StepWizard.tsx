import { twMerge } from 'tailwind-merge';

interface Step {
  id: string;
  label: string;
}

interface StepWizardProps {
  steps: Step[];
  currentStep: number;
}

export default function StepWizard({ steps, currentStep }: StepWizardProps) {
  return (
    <div className="flex items-center justify-center gap-0 mt-6">
      {steps.map((step, i) => {
        const status = i < currentStep ? 'complete' : i === currentStep ? 'active' : 'upcoming';
        return (
          <div key={step.id} className="flex items-center">
            {/* Step circle */}
            <div className="flex flex-col items-center">
              <div
                className={twMerge(
                  'w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all',
                  status === 'complete' && 'bg-brand-green text-white',
                  status === 'active' && 'bg-brand-charcoal text-white ring-4 ring-brand-green/20',
                  status === 'upcoming' && 'bg-gray-200 text-gray-500'
                )}
              >
                {status === 'complete' ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span
                className={twMerge(
                  'text-xs mt-1 font-medium',
                  status === 'active' ? 'text-brand-charcoal' : 'text-gray-400'
                )}
              >
                {step.label}
              </span>
            </div>

            {/* Connector */}
            {i < steps.length - 1 && (
              <div
                className={twMerge(
                  'h-0.5 w-12 md:w-20 mx-1 mb-4 transition-all',
                  i < currentStep ? 'bg-brand-green' : 'bg-gray-200'
                )}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
