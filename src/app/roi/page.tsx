import { ROICalculator } from '@/components/calculator';

export const metadata = {
  title: 'ROI Calculator | Xandeum pNode Analytics',
  description: 'Calculate your Xandeum pNode return on investment, break-even timeline, and monthly profitability.',
};

export default function ROIPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <ROICalculator />
    </div>
  );
}
