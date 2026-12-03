import React, { useEffect, useState } from 'react';
import { Menu, Wallet, X } from 'lucide-react';
import { GeckoLogoIcon } from './GeckoIcons';

export interface HeaderProps {
  onConnectWallet: () => void;
  walletFeedback: string | null;
}

interface NavLinkItem {
  href: string;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { href: '#stocks', label: 'Stocks' },
  { href: '#create-packet', label: 'Create Packet' },
  { href: '#claim-packet', label: 'Claim Gift' },
  { href: '#recent-packets', label: 'Packets' },
];

export const Header: React.FC<HeaderProps> = ({
  onConnectWallet,
  walletFeedback,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-[#F4D35E]/20 bg-[#08543C]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-3 sm:h-16 sm:gap-6 sm:px-6 md:gap-8 lg:px-8">
        {/* Zone 1: Brand Title */}
        <a
          href="#top"
          onClick={() => setIsMobileMenuOpen(false)}
          className="flex min-w-0 items-center gap-2 whitespace-nowrap font-display text-base font-bold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4D35E] sm:shrink-0 sm:gap-2.5 sm:text-lg"
        >
          <GeckoLogoIcon className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
          <span className="truncate">Gecko Red Packet</span>
        </a>

        {/* Zone 2: Concise Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-sm font-semibold text-white/85 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F4D35E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F4D35E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onConnectWallet}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl border border-[#F4D35E]/60 bg-[#0B6E4F] px-3 py-2 text-xs font-bold text-[#F4D35E] transition-all duration-150 hover:bg-[#F4D35E] hover:text-[#084C37] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E] sm:min-h-[40px] sm:gap-2 sm:px-4 sm:text-sm"
          >
            <Wallet className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{walletFeedback ?? 'Connect'}</span>
            <span className="hidden sm:inline">
              {walletFeedback ?? 'Connect Wallet'}
            </span>
          </button>

          <button
            type="button"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0B6E4F]/70 text-white transition-colors hover:border-[#F4D35E]/50 hover:text-[#F4D35E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E] md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#F4D35E]/15 bg-[#074B35] px-3 py-2 md:hidden"
        >
          <ul className="grid grid-cols-2 gap-1.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2 text-sm font-semibold text-white/90 transition-colors hover:bg-[#0B6E4F] hover:text-[#F4D35E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4D35E]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};

