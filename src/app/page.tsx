'use client';

import { usePNodes, useNetworkInfo, useRefreshData } from '@/lib/hooks';
import { NetworkStats } from '@/components/dashboard/NetworkStats';
import { PNodeTable } from '@/components/dashboard/PNodeTable';
import { AlertCircle, RefreshCw, Database } from 'lucide-react';

export default function DashboardPage() {
  const { data: nodes, isLoading: nodesLoading, error: nodesError, isFetching } = usePNodes();
  const { data: networkInfo, isLoading: networkLoading, error: networkError } = useNetworkInfo();
  const refreshData = useRefreshData();

  const isLoading = nodesLoading || networkLoading;
  const error = nodesError || networkError;

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-[#22222E] rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-32 bg-[#16161E] rounded-xl border border-[#2A2A3A]"></div>
            ))}
          </div>
          <div className="h-96 bg-[#16161E] rounded-xl border border-[#2A2A3A]"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-[#16161E] rounded-xl border border-[#2A2A3A] p-8 text-center">
          <AlertCircle className="w-12 h-12 text-[#EF4444] mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-white mb-2">Error Loading Data</h2>
          <p className="text-[#A0A0B0] mb-4">{error.message}</p>
          <button 
            onClick={refreshData} 
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#00D9FF] text-black font-medium rounded-lg hover:bg-[#00C4E6] transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Database className="w-8 h-8 text-[#00D9FF]" />
          <h1 className="text-3xl font-bold text-white">
            Xandeum pNode Network
          </h1>
        </div>
        <p className="text-[#A0A0B0]">
          Real-time analytics from the Xandeum gossip network via pRPC
        </p>
      </div>

      {/* Network Stats */}
      {networkInfo && (
        <div className="mb-8">
          <NetworkStats data={networkInfo} />
        </div>
      )}

      {/* pNode Table */}
      {nodes && nodes.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">All pNodes</h2>
            <span className="text-sm text-[#6B6B7B]">
              Data from <code className="bg-[#22222E] px-2 py-1 rounded text-[#00D9FF]">get-pods-with-stats</code>
            </span>
          </div>
          <PNodeTable 
            nodes={nodes} 
            onRefresh={refreshData}
            isRefreshing={isFetching}
          />
        </div>
      )}
    </div>
  );
}
