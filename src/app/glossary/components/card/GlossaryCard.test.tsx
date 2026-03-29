import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { render, screen, within, cleanup } from '@testing-library/react';
import GlossaryCard from './GlossaryCard';
import { WixGlossaryItem } from '@/types/wix';

/**
 * Test suite for the GlossaryCard component
 *
 * This suite tests the glossary card container
 */
describe('GlossaryCard', () => {
  const mockGlossaryItem: WixGlossaryItem = {
    _id: 'test-001',
    _createdDate: new Date('2024-01-15T10:00:00Z'),
    _updatedDate: new Date('2024-02-20T14:30:00Z'),
    name: 'Test Glossary Name',
    definition: 'This is a test definition for the glossary item.',
    other: 'Test "Other"',
  };

  const mockGlossaryItemWithoutOptionalFields: WixGlossaryItem = {
    _id: 'test-002',
    name: 'Minimal Glossary Item',
    definition: '',
  };

  beforeEach(() => {
    document.body.style.overflow = 'unset';
    vi.clearAllMocks();
  });

  afterEach(() => {
    document.body.style.overflow = 'unset';
    cleanup();
  });

  /**
   * Tests for basic card rendering
   * Verifies name, and definition
   */
  describe('Card Rendering', () => {
    it('should render the glossary name', () => {
      render(<GlossaryCard glossaryItem={mockGlossaryItem} />);
      expect(screen.getByText('Test Glossary Name')).toBeInTheDocument();
    });

    it('should render the glossary definition', () => {
      render(<GlossaryCard glossaryItem={mockGlossaryItem} />);
      expect(screen.queryByText(/definition/i)).toBeInTheDocument();
    });
  });

  /**
   * Tests for conditional rendering of optional fields
   * Verifies modal hides fields when data is missing
   */
  describe('Conditional Rendering', () => {
    it('should not render description section if description is missing', async () => {
      render(
        <GlossaryCard glossaryItem={mockGlossaryItemWithoutOptionalFields} />
      );

      expect(screen.queryByText(/other/i)).not.toBeInTheDocument();
    });
  });

  /**
   * Tests for handling multiple card instances
   * Verifies multiple cards work independently
   */
  describe('Multiple Instances', () => {
    it('should handle multiple resource cards independently', async () => {
      const glossaryItem1 = {
        ...mockGlossaryItem,
        _id: 'test-1',
        name: 'Resource 1',
      };
      const glossaryItem2 = {
        ...mockGlossaryItem,
        _id: 'test-2',
        name: 'Resource 2',
      };

      const { container } = render(
        <>
          <GlossaryCard glossaryItem={glossaryItem1} />
          <GlossaryCard glossaryItem={glossaryItem2} />
        </>
      );

      expect(within(container).getByText('Resource 2')).toBeInTheDocument();
    });
  });
});
