'use client';

import { Github, ExternalLink, Database } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#2A2A3A] bg-[#0D0D12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left - Data source */}
          <div className="flex items-center gap-2 text-sm text-[#6B6B7B]">
            <Database className="w-4 h-4 text-[#10B981]" />
            <span>Live data from Xandeum Gossip Network</span>
          </div>

          {/* Center - Links */}
          <div className="flex items-center gap-6">
            <a
              href="https://docs.xandeum.network"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-[#A0A0B0] hover:text-[#00D9FF] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Docs
            </a>
            <a
              href="https://github.com/nagavaishak/xandeum-pnode-analytics"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-[#A0A0B0] hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
          </div>

          {/* Right - Copyright */}
          <div className="text-sm text-[#6B6B7B]">
            Built for Superteam Earn Bounty 2025
          </div>
        </div>
      </div>
    </footer>
  );
}
