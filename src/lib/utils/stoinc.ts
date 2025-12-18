// =============================================================================
// STOINC Calculator Utility
// =============================================================================

import { STOINCInput, STOINCResult, Era, NFTType, ERA_MULTIPLIERS, NFT_MULTIPLIERS } from '@/lib/types';

/**
 * Calculate STOINC credits and earnings
 * Formula: N × S × P × √(stake) × era_multiplier × nft_multiplier
 */
export function calculateSTOINC(input: STOINCInput): STOINCResult {
  const { numNodes, storageGB, performanceScore, stakeXAND, era, nftType } = input;
  
  // Base formula: N × S × P × √(stake)
  const baseCredits = numNodes * storageGB * performanceScore * Math.sqrt(stakeXAND);
  
  // Get multipliers
  const eraMultiplier = ERA_MULTIPLIERS[era];
  const nftMultiplier = NFT_MULTIPLIERS[nftType];
  const totalMultiplier = eraMultiplier * nftMultiplier;
  
  // Apply multipliers
  const totalCredits = baseCredits * totalMultiplier;
  
  // Convert credits to SOL (rough estimate: 1000 credits = 0.1 SOL per month)
  const estimatedMonthlySOL = totalCredits / 10000;
  const estimatedYearlySOL = estimatedMonthlySOL * 12;
  
  return {
    baseCredits: Math.round(baseCredits * 100) / 100,
    eraMultiplier,
    nftMultiplier,
    totalMultiplier,
    totalCredits: Math.round(totalCredits * 100) / 100,
    estimatedMonthlySOL: Math.round(estimatedMonthlySOL * 1000) / 1000,
    estimatedYearlySOL: Math.round(estimatedYearlySOL * 1000) / 1000,
  };
}

/**
 * Calculate STOINC with USD price conversion
 */
export function calculateSTOINCWithPrice(input: STOINCInput, solPriceUSD: number) {
  const result = calculateSTOINC(input);
  
  return {
    ...result,
    estimatedMonthlyUSD: Math.round(result.estimatedMonthlySOL * solPriceUSD * 100) / 100,
    estimatedYearlyUSD: Math.round(result.estimatedYearlySOL * solPriceUSD * 100) / 100,
    solPriceUSD,
  };
}

/**
 * ROI Calculator Input
 */
interface ROIInput {
  hardwareCost: number;
  monthlyElectricity: number;
  monthlyInternet: number;
  stakeXAND: number;
  storageGB: number;
  era: Era;
  nftType: NFTType;
  solPrice: number;
}

/**
 * Calculate ROI metrics
 */
export function calculateROI(input: ROIInput) {
  const { hardwareCost, monthlyElectricity, monthlyInternet, stakeXAND, storageGB, era, nftType, solPrice } = input;
  
  // Calculate STOINC earnings first
  const stoincResult = calculateSTOINC({
    numNodes: 1,
    storageGB,
    performanceScore: 0.95, // Assume good performance
    stakeXAND,
    era,
    nftType,
  });
  
  const monthlyEarningsSOL = stoincResult.estimatedMonthlySOL;
  const monthlyEarningsUSD = monthlyEarningsSOL * solPrice;
  const monthlyOperatingCosts = monthlyElectricity + monthlyInternet;
  const monthlyProfitUSD = monthlyEarningsUSD - monthlyOperatingCosts;
  
  // Break-even in months (if profitable)
  const breakEvenMonths = monthlyProfitUSD > 0 
    ? Math.ceil(hardwareCost / monthlyProfitUSD)
    : Infinity;
  
  // First year calculations
  const yearlyEarningsUSD = monthlyEarningsUSD * 12;
  const yearlyOperatingCosts = monthlyOperatingCosts * 12;
  const yearlyProfitUSD = yearlyEarningsUSD - yearlyOperatingCosts - hardwareCost;
  const roiPercent = (yearlyProfitUSD / hardwareCost) * 100;
  
  return {
    monthlyEarningsSOL,
    monthlyEarningsUSD: Math.round(monthlyEarningsUSD * 100) / 100,
    monthlyOperatingCosts: Math.round(monthlyOperatingCosts * 100) / 100,
    monthlyProfitUSD: Math.round(monthlyProfitUSD * 100) / 100,
    breakEvenMonths,
    yearlyEarningsUSD: Math.round(yearlyEarningsUSD * 100) / 100,
    yearlyOperatingCosts: Math.round(yearlyOperatingCosts * 100) / 100,
    yearlyProfitUSD: Math.round(yearlyProfitUSD * 100) / 100,
    roiPercent: Math.round(roiPercent * 10) / 10,
    isProfitable: monthlyProfitUSD > 0,
    totalMultiplier: stoincResult.totalMultiplier,
  };
}

/**
 * Preset scenarios for quick testing
 */
export const PRESET_SCENARIOS: Record<string, STOINCInput> = {
  starter: {
    numNodes: 1,
    storageGB: 100,
    performanceScore: 0.9,
    stakeXAND: 500,
    era: 'main',
    nftType: 'none',
  },
  intermediate: {
    numNodes: 2,
    storageGB: 500,
    performanceScore: 0.95,
    stakeXAND: 2000,
    era: 'south',
    nftType: 'rabbit',
  },
  whale: {
    numNodes: 5,
    storageGB: 1000,
    performanceScore: 0.98,
    stakeXAND: 10000,
    era: 'deep_south',
    nftType: 'titan',
  },
  deep_south_titan: {
    numNodes: 1,
    storageGB: 500,
    performanceScore: 0.95,
    stakeXAND: 5000,
    era: 'deep_south',
    nftType: 'titan',
  },
};

// Utility functions
export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatUptime = (seconds: number): string => {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  if (days > 0) return `${days}d ${hours}h`;
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
};

export const truncateNodeId = (id: string): string => {
  if (id.length <= 16) return id;
  return `${id.slice(0, 8)}...${id.slice(-6)}`;
};

export const getHealthStatus = (score: number): 'excellent' | 'good' | 'fair' | 'poor' | 'offline' => {
  if (score >= 0.95) return 'excellent';
  if (score >= 0.85) return 'good';
  if (score >= 0.7) return 'fair';
  if (score > 0) return 'poor';
  return 'offline';
};
