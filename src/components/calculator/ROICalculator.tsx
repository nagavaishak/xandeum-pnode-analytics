'use client';

import { useState, useMemo } from 'react';
import { PiggyBank, TrendingUp, Clock, DollarSign, AlertCircle } from 'lucide-react';
import { Era, NFTType, ERA_LABELS, NFT_LABELS } from '@/lib/types';
import { calculateROI } from '@/lib/utils/stoinc';
import { cn } from '@/lib/utils';

export function ROICalculator() {
  // Hardware costs
  const [hardwareCost, setHardwareCost] = useState(500);
  const [monthlyElectricity, setMonthlyElectricity] = useState(30);
  const [monthlyInternet, setMonthlyInternet] = useState(50);

  // pNode config
  const [stakeXAND, setStakeXAND] = useState(1000);
  const [storageGB, setStorageGB] = useState(100);
  const [era, setEra] = useState<Era>('deep_south');
  const [nftType, setNftType] = useState<NFTType>('titan');
  const [solPrice, setSolPrice] = useState(200);

  // Calculate ROI
  const result = useMemo(() => {
    return calculateROI({
      hardwareCost,
      monthlyElectricity,
      monthlyInternet,
      stakeXAND,
      storageGB,
      era,
      nftType,
      solPrice,
    });
  }, [hardwareCost, monthlyElectricity, monthlyInternet, stakeXAND, storageGB, era, nftType, solPrice]);

  const isProfitable = result.monthlyProfitUSD > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-xl bg-gradient-to-br from-[#10B981] to-[#00D9FF]">
          <PiggyBank className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">ROI Calculator</h2>
          <p className="text-sm text-[#6B6B7B]">Calculate your break-even and profitability</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="space-y-6">
          {/* Costs Card */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-[#EF4444]" />
              Costs
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#A0A0B0]">Hardware Cost (One-time)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B7B]">$</span>
                  <input
                    type="number"
                    value={hardwareCost}
                    onChange={(e) => setHardwareCost(Number(e.target.value))}
                    className="input pl-8 tabular-nums"
                    min={0}
                  />
                </div>
                <p className="text-xs text-[#6B6B7B]">NUC, SSD, RAM, etc.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#A0A0B0]">Monthly Electricity</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B7B]">$</span>
                    <input
                      type="number"
                      value={monthlyElectricity}
                      onChange={(e) => setMonthlyElectricity(Number(e.target.value))}
                      className="input pl-8 tabular-nums"
                      min={0}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#A0A0B0]">Monthly Internet</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B7B]">$</span>
                    <input
                      type="number"
                      value={monthlyInternet}
                      onChange={(e) => setMonthlyInternet(Number(e.target.value))}
                      className="input pl-8 tabular-nums"
                      min={0}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* pNode Config Card */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">pNode Configuration</h3>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#A0A0B0]">Storage (GB)</label>
                  <input
                    type="number"
                    value={storageGB}
                    onChange={(e) => setStorageGB(Number(e.target.value))}
                    className="input tabular-nums"
                    min={60}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-[#A0A0B0]">Staked XAND</label>
                  <input
                    type="number"
                    value={stakeXAND}
                    onChange={(e) => setStakeXAND(Number(e.target.value))}
                    className="input tabular-nums"
                    min={0}
                  />
                </div>
              </div>

              {/* Era */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#A0A0B0]">Era</label>
                <select
                  value={era}
                  onChange={(e) => setEra(e.target.value as Era)}
                  className="input"
                >
                  {(Object.keys(ERA_LABELS) as Era[]).map((e) => (
                    <option key={e} value={e}>{ERA_LABELS[e]}</option>
                  ))}
                </select>
              </div>

              {/* NFT */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#A0A0B0]">NFT Boost</label>
                <select
                  value={nftType}
                  onChange={(e) => setNftType(e.target.value as NFTType)}
                  className="input"
                >
                  {(Object.keys(NFT_LABELS) as NFTType[]).map((n) => (
                    <option key={n} value={n}>{NFT_LABELS[n]}</option>
                  ))}
                </select>
              </div>

              {/* SOL Price */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#A0A0B0]">SOL Price (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6B7B]">$</span>
                  <input
                    type="number"
                    value={solPrice}
                    onChange={(e) => setSolPrice(Number(e.target.value))}
                    className="input pl-8 tabular-nums"
                    min={1}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Break-even Card */}
          <div className={cn(
            'card p-6 border-2',
            isProfitable ? 'border-[#10B981]/30 bg-[#10B981]/5' : 'border-[#EF4444]/30 bg-[#EF4444]/5'
          )}>
            <div className="flex items-center gap-2 mb-4">
              <Clock className={cn('w-5 h-5', isProfitable ? 'text-[#10B981]' : 'text-[#EF4444]')} />
              <h3 className="text-lg font-semibold text-white">Break-Even Analysis</h3>
            </div>

            {result.breakEvenMonths > 0 ? (
              <div className="text-center py-4">
                <p className="text-5xl font-bold text-[#10B981] tabular-nums">
                  {result.breakEvenMonths}
                </p>
                <p className="text-lg text-[#A0A0B0] mt-2">months to break even</p>
              </div>
            ) : (
              <div className="flex items-center gap-3 p-4 bg-[#EF4444]/10 rounded-lg">
                <AlertCircle className="w-5 h-5 text-[#EF4444]" />
                <p className="text-sm text-[#EF4444]">
                  Not profitable with current configuration
                </p>
              </div>
            )}
          </div>

          {/* Monthly Summary */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#00D9FF]" />
              <h3 className="text-lg font-semibold text-white">Monthly Summary</h3>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-[#2A2A3A]">
                <span className="text-sm text-[#A0A0B0]">Earnings (SOL)</span>
                <span className="font-mono text-sm text-[#10B981]">
                  +{result.monthlyEarningsSOL.toFixed(2)} SOL
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#2A2A3A]">
                <span className="text-sm text-[#A0A0B0]">Earnings (USD)</span>
                <span className="font-mono text-sm text-[#10B981]">
                  +${result.monthlyEarningsUSD.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#2A2A3A]">
                <span className="text-sm text-[#A0A0B0]">Operating Costs</span>
                <span className="font-mono text-sm text-[#EF4444]">
                  -${result.monthlyOperatingCosts.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center py-3 bg-[#12121A] rounded-lg px-3 -mx-3">
                <span className="text-sm font-medium text-white">Net Profit</span>
                <span className={cn(
                  'font-mono text-lg font-bold',
                  isProfitable ? 'text-[#10B981]' : 'text-[#EF4444]'
                )}>
                  {isProfitable ? '+' : ''}{result.monthlyProfitUSD.toFixed(2)} USD
                </span>
              </div>
            </div>
          </div>

          {/* Yearly Projection */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Yearly Projection</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-[#12121A] rounded-lg">
                <p className="text-2xl font-bold text-white tabular-nums">
                  ${Math.abs(result.yearlyProfitUSD).toLocaleString()}
                </p>
                <p className="text-xs text-[#6B6B7B] mt-1">
                  {isProfitable ? 'Yearly Profit' : 'Yearly Loss'}
                </p>
              </div>
              <div className="text-center p-4 bg-[#12121A] rounded-lg">
                <p className={cn(
                  'text-2xl font-bold tabular-nums',
                  result.roiPercent >= 0 ? 'text-[#10B981]' : 'text-[#EF4444]'
                )}>
                  {result.roiPercent >= 0 ? '+' : ''}{result.roiPercent}%
                </p>
                <p className="text-xs text-[#6B6B7B] mt-1">First Year ROI</p>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="p-4 bg-[#12121A] rounded-lg border border-[#2A2A3A]">
            <p className="text-xs text-[#6B6B7B]">
              <span className="text-[#F59E0B]">⚠️ Disclaimer:</span> These are estimates based on current network parameters. 
              Actual earnings depend on network usage, SOL price fluctuations, and other factors.
              DYOR before investing in pNode hardware.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
