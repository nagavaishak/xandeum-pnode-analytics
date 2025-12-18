// =============================================================================
// DATA HOOKS - React Query hooks for live pRPC data
// =============================================================================

'use client';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getPNodes, getNetworkInfo } from '@/lib/api/client';
import { PNode, NetworkInfo } from '@/lib/types';

// Refetch interval: 30 seconds
const REFETCH_INTERVAL = 30000;

/**
 * Fetch all pNodes from gossip network
 */
export function usePNodes() {
  return useQuery<PNode[], Error>({
    queryKey: ['pnodes'],
    queryFn: async () => {
      const response = await getPNodes();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch pNodes');
      }
      return response.data;
    },
    refetchInterval: REFETCH_INTERVAL,
    staleTime: REFETCH_INTERVAL / 2,
  });
}

/**
 * Fetch network info from gossip network
 */
export function useNetworkInfo() {
  return useQuery<NetworkInfo, Error>({
    queryKey: ['networkInfo'],
    queryFn: async () => {
      const response = await getNetworkInfo();
      if (!response.success) {
        throw new Error(response.error || 'Failed to fetch network info');
      }
      return response.data;
    },
    refetchInterval: REFETCH_INTERVAL,
    staleTime: REFETCH_INTERVAL / 2,
  });
}

/**
 * Manual refresh trigger
 */
export function useRefreshData() {
  const queryClient = useQueryClient();
  
  return () => {
    queryClient.invalidateQueries({ queryKey: ['pnodes'] });
    queryClient.invalidateQueries({ queryKey: ['networkInfo'] });
  };
}
