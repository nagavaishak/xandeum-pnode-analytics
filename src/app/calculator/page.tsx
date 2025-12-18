import { STOINCCalculator } from '@/components/calculator';

export const metadata = {
  title: 'STOINC Calculator | Xandeum pNode Analytics',
  description: 'Calculate your Xandeum pNode Storage Income (STOINC) earnings with era and NFT boost multipliers.',
};

export default function CalculatorPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <STOINCCalculator />
    </div>
  );
}
