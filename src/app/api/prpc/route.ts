import { NextRequest, NextResponse } from 'next/server';

// =============================================================================
// pRPC PROXY API ROUTE - LIVE DATA FROM XANDEUM NETWORK
// =============================================================================

interface PrpcResponse {
  jsonrpc: string;
  result?: unknown;
  error?: { code: number; message: string };
  id: number;
}

// WORKING PUBLIC ENDPOINT
const PRPC_ENDPOINT = 'http://192.190.136.28:6000/rpc';

// Cache with 30s TTL
const cache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_TTL = 30000;

async function callPrpc(method: string): Promise<unknown> {
  // Check cache
  const cached = cache.get(method);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    console.log(`[pRPC] Cache hit for ${method}`);
    return cached.data;
  }

  // Map method names
  const rpcMethod = method === 'getPeers' ? 'get-pods-with-stats' : 
                    method === 'getStats' ? 'get-stats' :
                    method === 'getVersion' ? 'get-version' : 
                    method === 'getNetworkInfo' ? 'get-pods-with-stats' : method;

  console.log(`[pRPC] Calling ${rpcMethod} on ${PRPC_ENDPOINT}`);

  // Use node's built-in http module for more reliable HTTP requests
  const http = await import('http');
  
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      jsonrpc: '2.0',
      method: rpcMethod,
      id: 1,
    });

    const url = new URL(PRPC_ENDPOINT);
    
    const options = {
      hostname: url.hostname,
      port: url.port || 6000,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
      timeout: 15000,
    };

    const req = http.request(options, (res) => {
      let data = '';
      
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        try {
          const parsed: PrpcResponse = JSON.parse(data);
          
          if (parsed.error) {
            reject(new Error(`RPC Error: ${parsed.error.message}`));
            return;
          }
          
          // Cache result
          cache.set(method, { data: parsed.result, timestamp: Date.now() });
          console.log(`[pRPC] Success! Got data for ${method}`);
          resolve(parsed.result);
        } catch (e) {
          reject(new Error(`Parse error: ${data.substring(0, 100)}`));
        }
      });
    });

    req.on('error', (e) => {
      console.error(`[pRPC] Request error:`, e.message);
      reject(e);
    });

    req.on('timeout', () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });

    req.write(postData);
    req.end();
  });
}

export async function GET(request: NextRequest) {
  const method = request.nextUrl.searchParams.get('method');

  if (!method) {
    return NextResponse.json({ error: 'method parameter required' }, { status: 400 });
  }

  try {
    const result = await callPrpc(method);

    // For getNetworkInfo, compute from pods data
    if (method === 'getNetworkInfo' && result && typeof result === 'object' && 'pods' in result) {
      const pods = (result as { pods: any[] }).pods || [];
      const now = Math.floor(Date.now() / 1000);
      const onlineThreshold = 300; // 5 minutes
      
      const onlinePods = pods.filter((p: any) => (now - p.last_seen_timestamp) < onlineThreshold);
      const totalStorage = pods.reduce((sum: number, p: any) => sum + (p.storage_committed || 0), 0);
      const totalUsed = pods.reduce((sum: number, p: any) => sum + (p.storage_used || 0), 0);
      const avgUptime = pods.length > 0 
        ? pods.reduce((sum: number, p: any) => sum + (p.uptime || 0), 0) / pods.length 
        : 0;

      return NextResponse.json({
        success: true,
        result: {
          totalNodes: pods.length,
          onlineNodes: onlinePods.length,
          averagePerformance: onlinePods.length / Math.max(pods.length, 1),
          totalStorageBytes: totalStorage,
          totalUsedBytes: totalUsed,
          averageUptimeSeconds: avgUptime,
        },
        timestamp: new Date().toISOString(),
        source: 'live'
      });
    }

    return NextResponse.json({
      success: true,
      result,
      timestamp: new Date().toISOString(),
      source: 'live'
    });
  } catch (error) {
    console.error('[pRPC] Error:', (error as Error).message);
    return NextResponse.json({
      success: false,
      error: (error as Error).message,
      timestamp: new Date().toISOString()
    }, { status: 500 });
  }
}
