'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Activity, 
  Calculator, 
  PiggyBank, 
  Github, 
  ExternalLink,
  Menu,
  X
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Network', href: '/', icon: Activity },
  { name: 'STOINC Calculator', href: '/calculator', icon: Calculator },
  { name: 'ROI Calculator', href: '/roi', icon: PiggyBank },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0D0D12]/95 backdrop-blur-sm border-b border-[#2A2A3A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#9D4EDD] flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-lg text-white group-hover:text-[#00D9FF] transition-colors">
              Xandeum pNode Analytics
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-[#00D9FF]/10 text-[#00D9FF]'
                      : 'text-[#A0A0B0] hover:text-white hover:bg-[#22222E]'
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* External Links */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href="https://github.com/nagavaishak/xandeum-pnode-analytics"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[#6B6B7B] hover:text-white hover:bg-[#22222E] transition-all"
              title="View on GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://docs.xandeum.network"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-[#6B6B7B] hover:text-white hover:bg-[#22222E] transition-all"
              title="Xandeum Docs"
            >
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#A0A0B0] hover:text-white hover:bg-[#22222E]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#2A2A3A] bg-[#0A0A0F]">
          <div className="px-4 py-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all',
                    isActive
                      ? 'bg-[#00D9FF]/10 text-[#00D9FF]'
                      : 'text-[#A0A0B0] hover:text-white hover:bg-[#22222E]'
                  )}
                >
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
