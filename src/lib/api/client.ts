// =============================================================================
// pRPC API CLIENT - LIVE DATA FROM XANDEUM GOSSIP NETWORK
// =============================================================================

import { PNode, NetworkInfo, APIResponse } from '@/lib/types';

/**
 * Transform raw pRPC pod data to our PNode format
 * ONLY uses real data from the API - no fake/random values
 */
function transformPodToNode(pod: any, index: number): PNode {
  const now = Math.floor(Date.now() / 1000);
  const lastSeen = pod.last_seen_timestamp || 0;
  const isOnline = (now - lastSeen) < 300; // Online if seen in last 5 minutes
  
  // Convert storage from bytes to GB
  const storageCommittedGB = pod.storage_committed ? pod.storage_committed / (1024 * 1024 * 1024) : 0;
  const storageUsedGB = pod.storage_used ? pod.storage_used / (1024 * 1024 * 1024) : 0;
  
  // Calculate uptime in a readable format
  const uptimeSeconds = pod.uptime || 0;
  
  return {
    // Real identifiers from API
    nodeId: pod.pubkey || `unknown-${index}`,
    shortId: pod.pubkey ? `${pod.pubkey.slice(0, 8)}...${pod.pubkey.slice(-6)}` : 'Unknown',
    address: pod.address || 'Unknown',
    
    // Real status from API
    status: isOnline ? 'online' : 'offline',
    isPublic: pod.is_public || false,
    lastSeenTimestamp: lastSeen,
    lastSeen: lastSeen ? new Date(lastSeen * 1000).toISOString() : 'Never',
    
    // Real storage from API
    storageCommitted: pod.storage_committed || 0,
    storageCommittedGB: Math.round(storageCommittedGB * 100) / 100,
    storageUsed: pod.storage_used || 0,
    storageUsedGB: Math.round(storageUsedGB * 1000) / 1000,
    storageUsagePercent: pod.storage_usage_percent || 0,
    
    // Real uptime from API
    uptimeSeconds: uptimeSeconds,
    uptimeDays: Math.floor(uptimeSeconds / 86400),
    
    // Real version from API
    version: pod.version || 'Unknown',
    
    // Real RPC port from API
    rpcPort: pod.rpc_port || 6000,
  };
}

/**
 * Fetch pNodes from live gossip network
 */
export async function getPNodes(): Promise<APIResponse<PNode[]>> {
  try {
    const response = await fetch('/api/prpc?method=getPeers');
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch pNodes');
    }
    
    // Handle {pods: [...]} response format
    const pods = data.result?.pods || data.result || [];
    
    const nodes: PNode[] = pods.map((pod: any, index: number) => 
      transformPodToNode(pod, index)
    );
    
    return {
      success: true,
      data: nodes,
      timestamp: data.timestamp || new Date().toISOString(),
      source: data.source || 'live',
      totalCount: data.result?.total_count || nodes.length,
    };
  } catch (error) {
    console.error('getPNodes error:', error);
    return {
      success: false,
      data: [],
      error: (error as Error).message,
      timestamp: new Date().toISOString(),
    };
  }
}

/**
 * Fetch network info computed from live gossip data
 */
export async function getNetworkInfo(): Promise<APIResponse<NetworkInfo>> {
  try {
    const response = await fetch('/api/prpc?method=getNetworkInfo');
    const data = await response.json();
    
    if (!data.success) {
      throw new Error(data.error || 'Failed to fetch network info');
    }
    
    return {
      success: true,
      data: data.result as NetworkInfo,
      timestamp: data.timestamp || new Date().toISOString(),
      source: data.source || 'live',
    };
  } catch (error) {
    console.error('getNetworkInfo error:', error);
    return {
      success: false,
      data: null as any,
      error: (error as Error).message,
      timestamp: new Date().toISOString(),
    };
  }
}

/**
 * Fetch single pNode by pubkey
 */
export async function getPNodeById(pubkey: string): Promise<APIResponse<PNode | null>> {
  try {
    const response = await getPNodes();
    if (!response.success || !response.data) {
      throw new Error('Failed to fetch pNodes');
    }
    
    const node = response.data.find(n => n.nodeId === pubkey);
    
    return {
      success: true,
      data: node || null,
      timestamp: new Date().toISOString(),
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error: (error as Error).message,
      timestamp: new Date().toISOString(),
    };
  }
}
