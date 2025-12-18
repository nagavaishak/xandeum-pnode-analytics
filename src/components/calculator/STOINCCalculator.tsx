'use client';

import { useState, useMemo } from 'react';
import { Calculator, TrendingUp, Coins, Sparkles, Info } from 'lucide-react';
import {
  Era,
  NFTType,
  ERA_LABELS,
  ERA_MULTIPLIERS,
  NFT_LABELS,
  NFT_MULTIPLIERS,
} from '@/lib/types';
import { calculateSTOINCWithPrice, PRESET_SCENARIOS } from '@/lib/utils/stoinc';
import { cn } from '@/lib/utils';

interface InputFieldProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  tooltip?: string;
}

function InputField({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  unit,
  tooltip,
}: InputFieldProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-[#A0A0B0]">{label}</label>
        {tooltip && (
          <div className="relative group">
            <Info className="w-4 h-4 text-[#6B6B7B] cursor-help" />
            <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-[#22222E] border border-[#2A2A3A] rounded-lg text-xs text-[#A0A0B0] w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
              {tooltip}
            </div>
          </div>
        )}
      </div>
      <div className="relative">
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          min={min}
          max={max}
          step={step}
          className="input pr-12 tabular-nums"
        />
        {unit && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-[#6B6B7B]">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

export function STOINCCalculator() {
  // Input state
  const [numNodes, setNumNodes] = useState(1);
  const [storageGB, setStorageGB] = useState(100);
  const [performanceScore, setPerformanceScore] = useState(0.95);
  const [stakeXAND, setStakeXAND] = useState(1000);
  const [era, setEra] = useState<Era>('deep_south');
  const [nftType, setNftType] = useState<NFTType>('titan');
  const [solPrice, setSolPrice] = useState(200);

  // Calculate results
  const result = useMemo(() => {
    return calculateSTOINCWithPrice(
      {
        numNodes,
        storageGB,
        performanceScore,
        stakeXAND,
        era,
        nftType,
      },
      solPrice
    );
  }, [numNodes, storageGB, performanceScore, stakeXAND, era, nftType, solPrice]);

  // Load preset
  const loadPreset = (presetKey: string) => {
    const preset = PRESET_SCENARIOS[presetKey];
    if (preset) {
      setNumNodes(preset.numNodes);
      setStorageGB(preset.storageGB);
      setPerformanceScore(preset.performanceScore);
      setStakeXAND(preset.stakeXAND);
      setEra(preset.era);
      setNftType(preset.nftType);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#9D4EDD]">
            <Calculator className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">STOINC Calculator</h2>
            <p className="text-sm text-[#6B6B7B]">Calculate your Storage Income earnings</p>
          </div>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="flex flex-wrap gap-2">
        <span className="text-sm text-[#6B6B7B] mr-2">Quick presets:</span>
        {Object.entries(PRESET_SCENARIOS).map(([key, preset]) => (
          <button
            key={key}
            onClick={() => loadPreset(key)}
            className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#22222E] text-[#A0A0B0] hover:bg-[#2A2A3A] hover:text-white transition-all border border-[#2A2A3A]"
          >
            {key.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inputs */}
        <div className="card p-6 space-y-5">
          <h3 className="text-lg font-semibold text-white mb-4">Configuration</h3>

          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Number of pNodes"
              value={numNodes}
              onChange={setNumNodes}
              min={1}
              max={100}
              tooltip="How many pNodes you operate"
            />
            <InputField
              label="Storage"
              value={storageGB}
              onChange={setStorageGB}
              min={60}
              max={10000}
              unit="GB"
              tooltip="Minimum 60GB per pNode"
            />
          </div>

          <InputField
            label="Performance Score"
            value={performanceScore}
            onChange={setPerformanceScore}
            min={0}
            max={1}
            step={0.01}
            tooltip="0-1 score based on uptime and responsiveness"
          />

          <InputField
            label="Staked XAND"
            value={stakeXAND}
            onChange={setStakeXAND}
            min={0}
            max={100000}
            unit="XAND"
            tooltip="Delegated stake affects earnings via √(stake)"
          />

          {/* Era Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#A0A0B0]">Era Boost</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(Object.keys(ERA_LABELS) as Era[]).map((eraKey) => (
                <button
                  key={eraKey}
                  onClick={() => setEra(eraKey)}
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm font-medium transition-all border',
                    era === eraKey
                      ? 'bg-[#9D4EDD]/20 border-[#9D4EDD] text-[#9D4EDD]'
                      : 'bg-[#22222E] border-[#2A2A3A] text-[#A0A0B0] hover:border-[#3A3A4A]'
                  )}
                >
                  <div>{ERA_LABELS[eraKey]}</div>
                  <div className="text-xs opacity-60">{ERA_MULTIPLIERS[eraKey]}×</div>
                </button>
              ))}
            </div>
          </div>

          {/* NFT Selector */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[#A0A0B0]">NFT Boost</label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {(Object.keys(NFT_LABELS) as NFTType[]).map((nftKey) => (
                <button
                  key={nftKey}
                  onClick={() => setNftType(nftKey)}
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm font-medium transition-all border',
                    nftType === nftKey
                      ? 'bg-[#00D9FF]/20 border-[#00D9FF] text-[#00D9FF]'
                      : 'bg-[#22222E] border-[#2A2A3A] text-[#A0A0B0] hover:border-[#3A3A4A]'
                  )}
                >
                  <div>{NFT_LABELS[nftKey]}</div>
                  <div className="text-xs opacity-60">{NFT_MULTIPLIERS[nftKey]}×</div>
                </button>
              ))}
            </div>
          </div>

          {/* SOL Price */}
          <InputField
            label="SOL Price"
            value={solPrice}
            onChange={setSolPrice}
            min={1}
            max={1000}
            unit="USD"
            tooltip="Current SOL/USD price for USD calculations"
          />
        </div>

        {/* Results */}
        <div className="space-y-4">
          {/* Main Earnings Card */}
          <div className="card p-6 bg-gradient-to-br from-[#1A1A24] to-[#22222E] border-[#00D9FF]/30">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-[#00D9FF]" />
              <h3 className="text-lg font-semibold text-white">Estimated Earnings</h3>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-[#6B6B7B] mb-1">Monthly (SOL)</p>
                <p className="text-3xl font-bold text-[#10B981] tabular-nums">
                  {result.estimatedMonthlySOL.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#6B6B7B] mb-1">Monthly (USD)</p>
                <p className="text-3xl font-bold text-white tabular-nums">
                  ${result.estimatedMonthlyUSD.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#6B6B7B] mb-1">Yearly (SOL)</p>
                <p className="text-2xl font-semibold text-[#10B981] tabular-nums">
                  {result.estimatedYearlySOL.toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-[#6B6B7B] mb-1">Yearly (USD)</p>
                <p className="text-2xl font-semibold text-white tabular-nums">
                  ${result.estimatedYearlyUSD.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Breakdown Card */}
          <div className="card p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-[#9D4EDD]" />
              <h3 className="text-lg font-semibold text-white">Calculation Breakdown</h3>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-[#2A2A3A]">
                <span className="text-sm text-[#A0A0B0]">Base Storage Credits</span>
                <span className="font-mono text-sm text-white">
                  {result.baseCredits.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#2A2A3A]">
                <span className="text-sm text-[#A0A0B0]">Era Multiplier ({ERA_LABELS[era]})</span>
                <span className="font-mono text-sm text-[#9D4EDD]">
                  ×{result.eraMultiplier}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#2A2A3A]">
                <span className="text-sm text-[#A0A0B0]">NFT Multiplier ({NFT_LABELS[nftType]})</span>
                <span className="font-mono text-sm text-[#00D9FF]">
                  ×{result.nftMultiplier}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-[#2A2A3A]">
                <span className="text-sm text-[#A0A0B0]">Total Multiplier</span>
                <span className="font-mono text-sm font-bold text-[#F59E0B]">
                  ×{result.totalMultiplier}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-[#A0A0B0]">Boosted Credits</span>
                <span className="font-mono text-sm font-bold text-white">
                  {result.totalCredits.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Formula Explanation */}
          <div className="card p-4 bg-[#12121A]">
            <p className="text-xs text-[#6B6B7B] mb-2">Formula:</p>
            <code className="text-xs text-[#00D9FF] font-mono">
              Credits = N × S × P × √(stake) × era_boost × nft_boost
            </code>
            <p className="text-xs text-[#6B6B7B] mt-2">
              Where N = nodes, S = storage (GB), P = performance (0-1)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
