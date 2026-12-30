"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useConfirmDialog } from "@/components/ConfirmDialog";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavigationClient() {
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const { showDialog, hideDialog, ConfirmDialog: Dialog } = useConfirmDialog();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openRewardz = useCallback(() => {
    window.open("https://rewardz.gg", "_blank", "noopener,noreferrer");
    hideDialog();
  }, [hideDialog]);

  const openWits = useCallback(() => {
    window.open("https://wits.gg", "_blank", "noopener,noreferrer");
    hideDialog();
  }, [hideDialog]);

  const openRainbet = useCallback(() => {
    window.open("https://rainbet.com/?r=frost", "_blank", "noopener,noreferrer");
    hideDialog();
  }, [hideDialog]);

  const handleRewardz = useCallback(() => {
    showDialog({
      title: "Visit Rewardz.gg",
      message: "You're about to visit Rewardz.gg. This will open in a new tab.",
      confirmText: "Visit Rewardz",
      cancelText: "Cancel",
      type: "default",
      onConfirm: openRewardz,
    });
  }, [showDialog, openRewardz]);

  const handleWits = useCallback(() => {
    showDialog({
      title: "Visit Wits.gg",
      message: "You're about to visit Wits.gg. This will open in a new tab.",
      confirmText: "Visit Wits",
      cancelText: "Cancel",
      type: "default",
      onConfirm: openWits,
    });
  }, [showDialog, openWits]);

  const handlePlayNow = useCallback(() => {
    showDialog({
      title: "Play at Rainbet Casino",
      message: "You're about to visit Rainbet Casino. Please gamble responsibly. 18+ only.",
      confirmText: "Play Now",
      cancelText: "Cancel",
      type: "warning",
      onConfirm: openRainbet,
    });
  }, [showDialog, openRainbet]);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  // Escape or a click elsewhere closes the phone menu
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMobileMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (menuRef.current?.contains(target) || menuButtonRef.current?.contains(target)) return;
      setIsMobileMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMobileMenuOpen]);

  const isCurrent = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      {/* Enhanced navigation */}
      <nav className="hidden md:flex items-center gap-8">
        <Link
          href="/"
          aria-current={isCurrent("/") ? "page" : undefined}
          className="relative px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors group"
        >
          Home
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ffc145] scale-x-0 group-aria-[current=page]:scale-x-100 group-hover:scale-x-100 transition-transform origin-left"></span>
        </Link>
        <Link
          href="/news"
          aria-current={isCurrent("/news") ? "page" : undefined}
          className="relative px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors group"
        >
          News
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ffc145] scale-x-0 group-aria-[current=page]:scale-x-100 group-hover:scale-x-100 transition-transform origin-left"></span>
        </Link>
        <button
          onClick={handleRewardz}
          className="relative px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors group cursor-pointer"
        >
          <span className="flex items-center gap-1">
            Rewardz
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </span>
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ffc145] scale-x-0 group-aria-[current=page]:scale-x-100 group-hover:scale-x-100 transition-transform origin-left"></span>
        </button>
        <button
          onClick={handleWits}
          className="relative px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors group cursor-pointer"
        >
          <span className="flex items-center gap-1">
            Wits
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </span>
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#ffc145] scale-x-0 group-aria-[current=page]:scale-x-100 group-hover:scale-x-100 transition-transform origin-left"></span>
        </button>
        <button
          onClick={handlePlayNow}
          className="inline-flex items-center gap-2 rounded-lg bg-[#ffc145] px-5 py-2.5 text-sm font-semibold text-[#0a0f1a] transition-colors hover:bg-[#ffd27a]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Play Now
        </button>
      </nav>

      {/* Mobile menu button */}
      <button
        ref={menuButtonRef}
        onClick={toggleMobileMenu}
        aria-expanded={isMobileMenuOpen}
        aria-controls="mobile-menu"
        className="md:hidden p-3 -mr-3 text-white/90 hover:text-white"
        aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
      >
        {isMobileMenuOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" ref={menuRef} className="md:hidden absolute top-16 left-0 right-0 bg-[#0a0f1a] border-b border-white/10 shadow-lg">
          <nav className="px-6 py-4 space-y-3">
            <Link
              href="/"
              aria-current={isCurrent("/") ? "page" : undefined}
              onClick={closeMobileMenu}
              className="block px-3 py-3 text-base font-medium text-white/90 hover:text-white transition-colors hover:bg-white/5 rounded aria-[current=page]:text-[#ffc145]"
            >
              Home
            </Link>
            <Link
              href="/news"
              aria-current={isCurrent("/news") ? "page" : undefined}
              onClick={closeMobileMenu}
              className="block px-3 py-3 text-base font-medium text-white/90 hover:text-white transition-colors hover:bg-white/5 rounded aria-[current=page]:text-[#ffc145]"
            >
              News
            </Link>
            <button
              onClick={() => {
                closeMobileMenu();
                handleRewardz();
              }}
              className="w-full text-left px-3 py-3 text-base font-medium text-white/90 hover:text-white transition-colors hover:bg-white/5 rounded aria-[current=page]:text-[#ffc145]"
            >
              <span className="flex items-center gap-1">
                Rewardz
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </span>
            </button>
            <button
              onClick={() => {
                closeMobileMenu();
                handleWits();
              }}
              className="w-full text-left px-3 py-3 text-base font-medium text-white/90 hover:text-white transition-colors hover:bg-white/5 rounded aria-[current=page]:text-[#ffc145]"
            >
              <span className="flex items-center gap-1">
                Wits
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </span>
            </button>
            <button
              onClick={() => {
                closeMobileMenu();
                handlePlayNow();
              }}
              className="mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#ffc145] px-4 text-base font-semibold text-[#0a0f1a] transition-colors hover:bg-[#ffd27a]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Play Now
            </button>
          </nav>
        </div>
      )}

      <Dialog />
    </>
  );
}