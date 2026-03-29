'use client';

import Link from 'next/link';
import Image from 'next/image';
import { getNavRoutes } from '../../../lib/routes/routes';
import { useState, useEffect, useRef } from 'react';

/**
 * @type JSX Element
 *
 * Navigation bar component
 * @exports {
 *  Nav
 * }
 */
export default function Nav() {
  const navRoutes = getNavRoutes();
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Handle Escape key, body scroll, and focus management
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handleFocusOut = (e: FocusEvent) => {
      if (
        isOpen &&
        menuRef.current &&
        !menuRef.current.contains(e.relatedTarget as Node) &&
        e.relatedTarget !== toggleButtonRef.current
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.addEventListener('focusout', handleFocusOut);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('focusout', handleFocusOut);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className="z-20 mt-2 flex items-center justify-between bg-white px-4 shadow dark:bg-black"
    >
      <Link href="/" className="flex items-center">
        <Image
          className="flex dark:invert"
          src="/images/logo.svg"
          alt="accessibility hub logo"
          width={100}
          height={20}
          priority
        />
      </Link>

      <ul className="hidden gap-6 py-5 md:flex">
        {navRoutes.map((route) => (
          <li
            key={route.path}
            className="border-r border-gray-400 px-6 text-[1.2rem] uppercase last:border-r-0"
          >
            <Link
              href={route.path}
              className="transition-colors hover:text-blue-600"
            >
              {route.name}
            </Link>
          </li>
        ))}
      </ul>

      <button
        ref={toggleButtonRef}
        className="z-50 flex w-6 flex-col gap-1.5 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-menu"
      >
        <span
          className={`h-0.5 w-full bg-current transition-all ${isOpen ? 'translate-y-2 rotate-45' : ''}`}
          aria-hidden="true"
        />
        <span
          className={`h-0.5 w-full bg-current transition-all ${isOpen ? 'opacity-0' : ''}`}
          aria-hidden="true"
        />
        <span
          className={`h-0.5 w-full bg-current transition-all ${isOpen ? '-translate-y-2 -rotate-45' : ''}`}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`fixed inset-0 z-40 ml-auto h-100 w-60 bg-white pt-12 transition-transform md:hidden dark:bg-[#202930] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <ul className="text-l flex h-full flex-col items-start justify-center gap-8 pl-12">
          {navRoutes.map((route) => (
            <li key={route.path}>
              <Link
                href={route.path}
                className="transition-scale transition-colors hover:text-blue-600"
                onClick={() => setIsOpen(false)}
                tabIndex={isOpen ? 0 : -1}
              >
                {route.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
