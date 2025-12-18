'use client';

import { Server, HardDrive, Clock, Wifi } from 'lucide-react';
import { NetworkInfo } from '@/lib/types';

interface NetworkStatsProps {
  data: NetworkInfo;
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  return `${days}d ${hours}h`;
}

export function NetworkStats({ data }: NetworkStatsProps) {
  const onlinePercentage = data.totalNodes > 0 
    ? ((data.onlineNodes / data.totalNodes) * 100).toFixed(1) 
    : '0';
  
  const storageUsedPercentage = data.totalStorageBytes > 0
    ? ((data.totalUsedBytes / data.totalStorageBytes) * 100).toFixed(4)
    : '0';

  return (
    <div className="space-y-4">
      {/* Live indicator */}
      <div className="flex items-center gap-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10B981]"></span>
        </span>
        <span className="text-[#10B981] font-medium text-sm">LIVE from Gossip Network</span>
        <span className="text-[#6B6B7B] text-sm">• Auto-refresh every 30s</span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Nodes */}
        <div className="bg-[#16161E] rounded-xl border border-[#2A2A3A] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#6B6B7B] text-sm font-medium">Total pNodes</p>
              <p className="text-3xl font-bold text-white mt-1">{data.totalNodes}</p>
              <p className="text-[#10B981] text-sm mt-1">
                {data.onlineNodes} online ({onlinePercentage}%)
              </p>
            </div>
            <div className="p-3 bg-[#00D9FF]/10 rounded-lg">
              <Server className="w-6 h-6 text-[#00D9FF]" />
            </div>
          </div>
        </div>

        {/* Online Status */}
        <div className="bg-[#16161E] rounded-xl border border-[#2A2A3A] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#6B6B7B] text-sm font-medium">Network Health</p>
              <p className="text-3xl font-bold text-white mt-1">
                {(data.averagePerformance * 100).toFixed(1)}%
              </p>
              <p className="text-[#A0A0B0] text-sm mt-1">
                Nodes responding
              </p>
            </div>
            <div className={`p-3 rounded-lg ${
              data.averagePerformance >= 0.9 ? 'bg-[#10B981]/10' :
              data.averagePerformance >= 0.7 ? 'bg-[#F59E0B]/10' : 'bg-[#EF4444]/10'
            }`}>
              <Wifi className={`w-6 h-6 ${
                data.averagePerformance >= 0.9 ? 'text-[#10B981]' :
                data.averagePerformance >= 0.7 ? 'text-[#F59E0B]' : 'text-[#EF4444]'
              }`} />
            </div>
          </div>
        </div>

        {/* Total Storage */}
        <div className="bg-[#16161E] rounded-xl border border-[#2A2A3A] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#6B6B7B] text-sm font-medium">Total Storage</p>
              <p className="text-3xl font-bold text-white mt-1">
                {formatBytes(data.totalStorageBytes)}
              </p>
              <p className="text-[#A0A0B0] text-sm mt-1">
                {formatBytes(data.totalUsedBytes)} used ({storageUsedPercentage}%)
              </p>
            </div>
            <div className="p-3 bg-[#9D4EDD]/10 rounded-lg">
              <HardDrive className="w-6 h-6 text-[#9D4EDD]" />
            </div>
          </div>
        </div>

        {/* Average Uptime */}
        <div className="bg-[#16161E] rounded-xl border border-[#2A2A3A] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#6B6B7B] text-sm font-medium">Avg. Uptime</p>
              <p className="text-3xl font-bold text-white mt-1">
                {formatUptime(data.averageUptimeSeconds)}
              </p>
              <p className="text-[#A0A0B0] text-sm mt-1">
                Per node average
              </p>
            </div>
            <div className="p-3 bg-[#F59E0B]/10 rounded-lg">
              <Clock className="w-6 h-6 text-[#F59E0B]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
