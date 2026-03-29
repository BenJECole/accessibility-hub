'use client';
import { WixResource } from '@/types/wix';
import { useState, useEffect, useRef } from 'react';
import ResourceDetailModal from '../details/DetailModal';

interface ResourceCardProps {
  resource: WixResource;
}

export default function ResourceCard({ resource }: ResourceCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);

  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    openButtonRef.current?.focus();
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };

    if (isModalOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';

      modalRef.current?.focus();
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isModalOpen]);

  const handleModalKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') {
      const focusableElements = modalRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );

      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[
        focusableElements.length - 1
      ] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    }
  };

  return (
    <>
      {((resource.links && resource.links.length > 0)  || resource.description) && <div
        className="flex h-50 break-inside-avoid flex-col justify-between rounded-sm bg-[#d4e9f2] px-6 py-8 dark:bg-[#172627]"
        tabIndex={0}
        aria-label={resource.title}
      >
        <h2 className="mb-4 text-xl font-medium md:text-2xl dark:text-white">
          {resource.title}
        </h2>
        <button
          ref={openButtonRef}
          className="rounded-sm bg-[#86CAEF] py-3 text-sm font-light transition-opacity hover:opacity-90 focus:ring-2 focus:ring-[#86CAEF] focus:ring-offset-2 focus:outline-none md:text-[0.9em] dark:bg-[#45464f] dark:focus:ring-[#35363f]"
          onClick={openModal}
          aria-label={`View more details about ${resource.title}`}
        >
          View more
        </button>
      </div>}

      {isModalOpen && (
        <ResourceDetailModal
          resource={resource}
          closeModal={closeModal}
          modalRef={modalRef}
          handleModalKeyDown={handleModalKeyDown}
        />
      )}
    </>
  );
}
