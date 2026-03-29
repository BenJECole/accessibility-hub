'use client';
import { WixResource } from '@/types/wix';
import { RefObject } from 'react';

interface DetailProps {
  resource: WixResource;
  modalRef: RefObject<HTMLDivElement | null>;
  closeModal: () => void;
  handleModalKeyDown: (e: React.KeyboardEvent) => void;
}

export default function ResourceDetailModal({
  resource,
  modalRef,
  closeModal,
  handleModalKeyDown,
}: DetailProps) {
  return (
    <div
      className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 dark:bg-black/80"
      onClick={closeModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-[#e5f1f6] shadow-xl dark:bg-[#172627]"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleModalKeyDown}
        tabIndex={-1}
      >
        <div className="p-6 md:p-8">
          <div className="mb-4 flex items-start justify-between">
            <h2
              id="modal-title"
              className="pr-4 text-2xl font-medium md:text-3xl dark:text-white"
            >
              {resource.title}
            </h2>
            <button
              onClick={closeModal}
              className="rounded p-1 text-2xl leading-none text-gray-500 hover:text-gray-700 focus:ring-2 focus:ring-[#86CAEF] focus:outline-none dark:text-gray-400 dark:hover:text-gray-200"
              aria-label="Close modal"
            >
              ×
            </button>
          </div>
          <div className="space-y-4">
            {resource.description && (
              <div tabIndex={0} aria-label={resource.description}>
                <p className="text-base leading-relaxed dark:text-gray-200">
                  {resource.description}
                </p>
              </div>
            )}

            {resource.links && resource.links.length > 0 && (
              <>
                <h3 className="mb-1 text-sm font-semibold text-gray-600 dark:text-gray-400">
                  Links
                </h3>
                {resource.links.map((link, index) => {
                  return (
                    <div
                      key={index}
                      className="overflow-hidden bg-gray-300/12 px-4 py-2"
                    >
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-[#242c68] hover:underline focus:underline focus:ring-1 focus:outline-none dark:text-[#86CAEF]"
                      >
                        {link.title ? link.title : link.url}
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </div>
                  );
                })}
              </>
            )}
          </div>

          <div className="mt-6 flex justify-end gap-3 border-t border-gray-200 pt-4 dark:border-gray-700">
            <button
              onClick={closeModal}
              className="rounded bg-gray-200 px-6 py-2 text-gray-800 transition-colors hover:bg-gray-300 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:outline-none dark:bg-gray-700/60 dark:text-gray-200 dark:hover:bg-gray-600"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
