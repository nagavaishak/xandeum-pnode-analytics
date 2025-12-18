'use client';

import { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, RefreshCw, Globe, Lock, Wifi, WifiOff } from 'lucide-react';
import { PNode } from '@/lib/types';

interface PNodeTableProps {
  nodes: PNode[];
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

type SortKey = 'storageCommittedGB' | 'uptimeSeconds' | 'version' | 'status';
type SortDirection = 'asc' | 'desc';

function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  if (days > 0) return `${days}d ${hours}h`;
  const minutes = Math.floor((seconds % 3600) / 60);
  return `${hours}h ${minutes}m`;
}

function formatStorage(gb: number): string {
  if (gb >= 1000) return `${(gb / 1000).toFixed(1)} TB`;
  if (gb >= 1) return `${gb.toFixed(1)} GB`;
  return `${(gb * 1024).toFixed(0)} MB`;
}

function formatTimestamp(ts: number): string {
  if (!ts) return 'Never';
  const date = new Date(ts * 1000);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
  return `${Math.floor(diffMins / 1440)}d ago`;
}

export function PNodeTable({ nodes, onRefresh, isRefreshing }: PNodeTableProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'online' | 'offline' | 'public'>('all');
  const [sortKey, setSortKey] = useState<SortKey>('storageCommittedGB');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  // Filter and sort nodes
  const filteredNodes = useMemo(() => {
    let result = [...nodes];

    // Search filter - search by pubkey or address
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (node) =>
          node.nodeId.toLowerCase().includes(searchLower) ||
          node.address.toLowerCase().includes(searchLower)
      );
    }

    // Status filter
    if (statusFilter === 'online') {
      result = result.filter((node) => node.status === 'online');
    } else if (statusFilter === 'offline') {
      result = result.filter((node) => node.status === 'offline');
    } else if (statusFilter === 'public') {
      result = result.filter((node) => node.isPublic);
    }

    // Sort
    result.sort((a, b) => {
      let aVal: any = a[sortKey];
      let bVal: any = b[sortKey];
      
      if (sortKey === 'status') {
        aVal = a.status === 'online' ? 1 : 0;
        bVal = b.status === 'online' ? 1 : 0;
      }
      
      const modifier = sortDirection === 'asc' ? 1 : -1;
      if (aVal < bVal) return -1 * modifier;
      if (aVal > bVal) return 1 * modifier;
      return 0;
    });

    return result;
  }, [nodes, search, statusFilter, sortKey, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredNodes.length / itemsPerPage);
  const paginatedNodes = filteredNodes.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDirection('desc');
    }
  };

  const SortIcon = ({ columnKey }: { columnKey: SortKey }) => {
    if (sortKey !== columnKey) return null;
    return sortDirection === 'asc' ? (
      <ChevronUp className="w-4 h-4" />
    ) : (
      <ChevronDown className="w-4 h-4" />
    );
  };

  const onlineCount = nodes.filter(n => n.status === 'online').length;
  const publicCount = nodes.filter(n => n.isPublic).length;

  return (
    <div className="bg-[#16161E] rounded-xl border border-[#2A2A3A] overflow-hidden">
      {/* Header / Filters */}
      <div className="p-4 border-b border-[#2A2A3A]">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B6B7B]" />
            <input
              type="text"
              placeholder="Search by pubkey or address..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full bg-[#12121A] border border-[#2A2A3A] rounded-lg px-4 py-2 pl-10 text-white placeholder-[#6B6B7B] focus:outline-none focus:border-[#00D9FF]"
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Status Filter */}
            <div className="flex items-center gap-1 bg-[#12121A] rounded-lg p-1">
              {(['all', 'online', 'offline', 'public'] as const).map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setStatusFilter(status);
                    setCurrentPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    statusFilter === status
                      ? 'bg-[#22222E] text-white'
                      : 'text-[#6B6B7B] hover:text-white'
                  }`}
                >
                  {status === 'all' ? 'All' : status === 'public' ? 'Public' : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>

            {/* Refresh Button */}
            {onRefresh && (
              <button
                onClick={onRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2 px-4 py-2 bg-[#22222E] text-white rounded-lg hover:bg-[#2A2A3A] disabled:opacity-50 transition-all"
              >
                <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">Refresh</span>
              </button>
            )}
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-3 flex items-center gap-4 text-sm">
          <span className="text-[#6B6B7B]">
            Showing <span className="text-white font-medium">{filteredNodes.length}</span> of {nodes.length} nodes
          </span>
          <span className="text-[#10B981]">● {onlineCount} online</span>
          <span className="text-[#6B6B7B]">● {nodes.length - onlineCount} offline</span>
          <span className="text-[#00D9FF]">◉ {publicCount} public</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-[#12121A]">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#6B6B7B] uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#6B6B7B] uppercase tracking-wider">
                Pubkey
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#6B6B7B] uppercase tracking-wider">
                Address
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-[#6B6B7B] uppercase tracking-wider cursor-pointer hover:text-white"
                onClick={() => handleSort('storageCommittedGB')}
              >
                <div className="flex items-center gap-1">
                  Storage
                  <SortIcon columnKey="storageCommittedGB" />
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-[#6B6B7B] uppercase tracking-wider cursor-pointer hover:text-white"
                onClick={() => handleSort('uptimeSeconds')}
              >
                <div className="flex items-center gap-1">
                  Uptime
                  <SortIcon columnKey="uptimeSeconds" />
                </div>
              </th>
              <th 
                className="px-4 py-3 text-left text-xs font-medium text-[#6B6B7B] uppercase tracking-wider cursor-pointer hover:text-white"
                onClick={() => handleSort('version')}
              >
                <div className="flex items-center gap-1">
                  Version
                  <SortIcon columnKey="version" />
                </div>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[#6B6B7B] uppercase tracking-wider">
                Last Seen
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#2A2A3A]">
            {paginatedNodes.map((node, index) => (
              <tr key={`${node.nodeId}-${index}`} className="hover:bg-[#1A1A24] transition-colors">
                {/* Status */}
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {node.status === 'online' ? (
                      <Wifi className="w-4 h-4 text-[#10B981]" />
                    ) : (
                      <WifiOff className="w-4 h-4 text-[#6B6B7B]" />
                    )}
                    {node.isPublic ? (
                      <Globe className="w-4 h-4 text-[#00D9FF]" />
                    ) : (
                      <Lock className="w-4 h-4 text-[#6B6B7B]" />
                    )}
                  </div>
                </td>
                
                {/* Pubkey */}
                <td className="px-4 py-3">
                  <span className="font-mono text-sm text-white" title={node.nodeId}>
                    {node.shortId}
                  </span>
                </td>
                
                {/* Address */}
                <td className="px-4 py-3">
                  <span className="font-mono text-sm text-[#A0A0B0]">
                    {node.address}
                  </span>
                </td>
                
                {/* Storage */}
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-white">
                      {formatStorage(node.storageCommittedGB)}
                    </span>
                    {node.storageUsedGB > 0 && (
                      <span className="text-xs text-[#6B6B7B]">
                        {formatStorage(node.storageUsedGB)} used
                      </span>
                    )}
                  </div>
                </td>
                
                {/* Uptime */}
                <td className="px-4 py-3">
                  <span className="text-sm text-[#A0A0B0]">
                    {formatUptime(node.uptimeSeconds)}
                  </span>
                </td>
                
                {/* Version */}
                <td className="px-4 py-3">
                  <span className={`inline-flex px-2 py-1 rounded text-xs font-medium ${
                    node.version.startsWith('0.8') 
                      ? 'bg-[#10B981]/20 text-[#10B981]' 
                      : 'bg-[#F59E0B]/20 text-[#F59E0B]'
                  }`}>
                    {node.version}
                  </span>
                </td>
                
                {/* Last Seen */}
                <td className="px-4 py-3">
                  <span className={`text-sm ${
                    node.status === 'online' ? 'text-[#10B981]' : 'text-[#6B6B7B]'
                  }`}>
                    {formatTimestamp(node.lastSeenTimestamp)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="p-4 border-t border-[#2A2A3A] flex items-center justify-between">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-[#22222E] text-white rounded-lg hover:bg-[#2A2A3A] disabled:opacity-50 transition-all"
          >
            Previous
          </button>
          <span className="text-sm text-[#A0A0B0]">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-[#22222E] text-white rounded-lg hover:bg-[#2A2A3A] disabled:opacity-50 transition-all"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
