import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import ResourceDetailModal from './DetailModal';
import { WixResource } from '@/types/wix';
import { createRef } from 'react';

describe('ResourceDetailModal', () => {
  const mockResource: WixResource = {
    _id: 'test-001',
    _createdDate: new Date('2024-01-15T10:00:00Z'),
    _updatedDate: new Date('2024-02-20T14:30:00Z'),
    title: 'Test Resource Title',
    description: 'This is a test description for the resource.',
    links: [
      {
        _id: 'link-001',
        title: 'Test Link',
        url: 'https://example.com/resource',
      },
    ],
    source: 'Test Source',
  };

  const mockResourceMinimal: WixResource = {
    _id: 'test-002',
    title: 'Minimal Resource',
    description: 'Description for minimal modal',
    source: 'Minimal Source',
  };

  const mockCloseModal = vi.fn();
  const mockHandleModalKeyDown = vi.fn();
  const mockModalRef = createRef<HTMLDivElement>();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  describe('Modal Structure', () => {
    it('should render the modal dialog', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const dialog = screen.getByRole('dialog');
      expect(dialog).toBeInTheDocument();
    });

    it('should have aria-modal attribute', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-modal', 'true');
    });

    it('should have aria-labelledby pointing to modal title', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('aria-labelledby', 'modal-title');
    });

    it('should have tabindex -1 on modal content', () => {
      const { container } = render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const modalContent = container.querySelector('[tabindex="-1"]');
      expect(modalContent).toBeInTheDocument();
    });
  });

  describe('Content Rendering', () => {
    it('should display resource title', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const title = screen.getByText('Test Resource Title');
      expect(title).toBeInTheDocument();
      expect(title).toHaveAttribute('id', 'modal-title');
    });

    it('should display resource description when present', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      expect(
        screen.getByText('This is a test description for the resource.')
      ).toBeInTheDocument();
    });

    it('should display resource link when present', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const link = screen.getByRole('link', {
        name: /Test Link/i,
      });
      expect(link).toBeInTheDocument();
      expect(link).toHaveAttribute('href', 'https://example.com/resource');
    });

    it('should not display link section when link is missing', () => {
      render(
        <ResourceDetailModal
          resource={mockResourceMinimal}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
  });

  describe('Close Functionality', () => {
    it('should render X close button in header', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const closeButton = screen.getByRole('button', { name: /close modal/i });
      expect(closeButton).toBeInTheDocument();
      expect(closeButton.textContent).toBe('×');
    });

    it('should call closeModal when X button is clicked', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const closeButton = screen.getByRole('button', { name: /close modal/i });
      fireEvent.click(closeButton);

      expect(mockCloseModal).toHaveBeenCalledTimes(1);
    });

    it('should render Close button in footer', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const closeButton = screen.getByRole('button', { name: /^close$/i });
      expect(closeButton).toBeInTheDocument();
    });

    it('should call closeModal when footer Close button is clicked', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const closeButton = screen.getByRole('button', { name: /^close$/i });
      fireEvent.click(closeButton);

      expect(mockCloseModal).toHaveBeenCalledTimes(1);
    });

    it('should call closeModal when backdrop is clicked', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const dialog = mockModalRef.current;
      const backdrop = dialog?.parentElement;

      if (backdrop) {
        fireEvent.click(backdrop);
      }

      expect(mockCloseModal).toHaveBeenCalledTimes(1);
    });

    it('should not call closeModal when clicking inside modal content', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const title = screen.getByText('Test Resource Title');
      fireEvent.click(title);

      expect(mockCloseModal).not.toHaveBeenCalled();
    });
  });

  describe('Keyboard Handling', () => {
    it('should call handleModalKeyDown when key is pressed', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const dialog = screen.getByRole('dialog');
      const modalContent = dialog.querySelector('[tabindex="-1"]');

      if (modalContent) {
        fireEvent.keyDown(modalContent, { key: 'Tab' });
      }

      expect(mockHandleModalKeyDown).toHaveBeenCalled();
    });
  });

  describe('Styling and Layout', () => {
    it('should have backdrop with semi-transparent background', () => {
      const { container } = render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const backdrop = container.querySelector('.fixed.inset-0');
      expect(backdrop?.className).toMatch(/bg-black\/50/);
    });

    it('should have dark mode backdrop styling', () => {
      const { container } = render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const backdrop = container.querySelector('.fixed.inset-0');
      expect(backdrop?.className).toMatch(/dark:bg-black\/80/);
    });

    it('should center modal on screen', () => {
      const { container } = render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const backdrop = container.querySelector('.fixed.inset-0');
      expect(backdrop?.className).toMatch(/flex/);
      expect(backdrop?.className).toMatch(/items-center/);
      expect(backdrop?.className).toMatch(/justify-center/);
    });

    it('should have scrollable content area', () => {
      const { container } = render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const modalContent = container.querySelector('.overflow-y-auto');
      expect(modalContent).toBeInTheDocument();
      expect(modalContent?.className).toMatch(/max-h-\[90vh\]/);
    });
  });

  describe('Section Headers', () => {
    it('should have section headers for each field', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      expect(screen.getByText('Links')).toBeInTheDocument();
    });
  });

  describe('Accessibility Features', () => {
    it('should have focus ring on close buttons', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const closeButtons = screen.getAllByRole('button');
      closeButtons.forEach((button) => {
        expect(button.className).toMatch(/focus:ring/);
      });
    });

    it('should have focus ring on links', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const links = screen.getAllByRole('link');

      links.forEach((link) => {
        expect(link.className).toMatch(/focus:ring/);
      });
    });

    it('should have hover states on interactive elements', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const closeButton = screen.getByRole('button', { name: /close modal/i });
      expect(closeButton.className).toMatch(/hover:/);
    });
  });

  describe('Dark Mode Support', () => {
    it('should have dark mode classes on modal content', () => {
      const { container } = render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const modalContent = container.querySelector('.bg-\\[\\#e5f1f6\\]');
      expect(modalContent?.className).toMatch(/dark:bg-\[#172627\]/);
    });

    it('should have dark mode text colors', () => {
      render(
        <ResourceDetailModal
          resource={mockResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      const title = screen.getByText('Test Resource Title');
      expect(title.className).toMatch(/dark:text-white/);
    });
  });

  describe('Edge Cases', () => {
    it('should handle long descriptions gracefully', () => {
      const longDescriptionResource = {
        ...mockResource,
        description: 'Lorem ipsum '.repeat(100),
      };

      render(
        <ResourceDetailModal
          resource={longDescriptionResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      expect(screen.getByText(/Lorem ipsum/)).toBeInTheDocument();
    });

    it('should handle very long titles', () => {
      const longTitleResource = {
        ...mockResource,
        title: 'Very Long Title '.repeat(20),
      };

      render(
        <ResourceDetailModal
          resource={longTitleResource}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      expect(screen.getByText(/Very Long Title/)).toBeInTheDocument();
    });

    it('should handle resource with all optional fields missing', () => {
      render(
        <ResourceDetailModal
          resource={mockResourceMinimal}
          closeModal={mockCloseModal}
          modalRef={mockModalRef}
          handleModalKeyDown={mockHandleModalKeyDown}
        />
      );

      expect(screen.getByText('Minimal Resource')).toBeInTheDocument();
      expect(screen.queryByText(/links/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/_updatedDate/i)).not.toBeInTheDocument();
    });
  });
});
