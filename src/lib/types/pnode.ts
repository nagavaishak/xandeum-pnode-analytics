// =============================================================================
// TYPES - Matching real Xandeum pRPC API response
// =============================================================================

/**
 * pNode data from get-pods-with-stats API
 * All fields are REAL data from the gossip network
 */
export interface PNode {
  // Identifiers
  nodeId: string;           // pubkey from API
  shortId: string;          // Truncated pubkey for display
  address: string;          // IP:Port from API
  
  // Status
  status: 'online' | 'offline';
  isPublic: boolean;        // is_public from API
  lastSeenTimestamp: number; // Unix timestamp
  lastSeen: string;         // ISO string
  
  // Storage (from API)
  storageCommitted: number;     // Bytes
  storageCommittedGB: number;   // Gigabytes
  storageUsed: number;          // Bytes
  storageUsedGB: number;        // Gigabytes
  storageUsagePercent: number;  // Percentage
  
  // Uptime (from API)
  uptimeSeconds: number;
  uptimeDays: number;
  
  // Version (from API)
  version: string;
  
  // RPC Port
  rpcPort: number;
}

/**
 * Network-wide statistics computed from pods data
 */
export interface NetworkInfo {
  totalNodes: number;
  onlineNodes: number;
  averagePerformance: number;  // onlineNodes / totalNodes
  totalStorageBytes: number;
  totalUsedBytes: number;
  averageUptimeSeconds: number;
}

/**
 * API Response wrapper
 */
export interface APIResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  timestamp: string;
  source?: string;
  totalCount?: number;
}

/**
 * STOINC Calculator types (for calculator feature)
 */
export type Era = 'deep_south' | 'south' | 'main' | 'coal';
export type NFTType = 'titan' | 'dragon' | 'coyote' | 'rabbit' | 'none';

export const ERA_MULTIPLIERS: Record<Era, number> = {
  deep_south: 16,
  south: 10,
  main: 7,
  coal: 3.5,
};

export const NFT_MULTIPLIERS: Record<NFTType, number> = {
  titan: 11,
  dragon: 4,
  coyote: 2.5,
  rabbit: 1.5,
  none: 1,
};

export const ERA_LABELS: Record<Era, string> = {
  deep_south: 'Deep South',
  south: 'South',
  main: 'Main',
  coal: 'Coal',
};

export const NFT_LABELS: Record<NFTType, string> = {
  titan: 'Titan',
  dragon: 'Dragon',
  coyote: 'Coyote',
  rabbit: 'Rabbit',
  none: 'None',
};

export interface STOINCInput {
  numNodes: number;
  storageGB: number;
  performanceScore: number;
  stakeXAND: number;
  era: Era;
  nftType: NFTType;
}

export interface STOINCResult {
  baseCredits: number;
  eraMultiplier: number;
  nftMultiplier: number;
  totalMultiplier: number;
  totalCredits: number;
  estimatedMonthlySOL: number;
  estimatedYearlySOL: number;
}
