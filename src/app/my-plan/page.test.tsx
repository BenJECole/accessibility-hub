import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { WixMyPlanItem } from '@/types/wix';
import type { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import type { ReadonlyURLSearchParams } from 'next/navigation';
import { useRouter, useSearchParams } from 'next/navigation';

// Mock data needs to be hoisted before imports
const mockPlans: WixMyPlanItem[] = [
  {
    _id: 'plan_001',
    title: 'Basic Accessibility Plan',
    duration: '1 week',
    cost: { tag: 'Free', amount: '$0', label: 'Free' },
    body: 'Learn the basics of accessibility with hands-on examples and practical exercises.',
    community: ['Beginners', 'Students'],
  },
  {
    _id: 'plan_002',
    title: 'Advanced Web Accessibility',
    duration: '1 month',
    cost: { tag: 'Paid', amount: '$99', label: '$99' },
    body: 'Deep dive into WCAG guidelines and advanced accessibility patterns.',
    community: ['Developers', 'Designers'],
  },
  {
    _id: 'plan_003',
    title: 'Quick ARIA Guide',
    duration: '3 days',
    cost: { tag: 'Free', amount: '$0', label: 'Free' },
    body: 'Master ARIA attributes and roles for better semantic HTML.',
    community: ['Developers'],
  },
  {
    _id: 'plan_004',
    title: 'Screen Reader Testing',
    duration: '2 weeks',
    cost: { tag: 'Paid', amount: '$149', label: '$149' },
    body: 'Learn how to test your applications with popular screen readers.',
    community: ['QA Engineers', 'Developers'],
  },
];

// Mock Next.js navigation hooks
vi.mock('next/navigation', () => ({
  useRouter: vi.fn(() => ({
    replace: vi.fn(),
  })),
  useSearchParams: vi.fn(() => new URLSearchParams()),
  usePathname: vi.fn(() => '/my-plan'),
}));

// Mock the debounce hook to return the function directly
vi.mock('use-debounce', () => ({
  useDebouncedCallback: <T extends (...args: never[]) => unknown>(fn: T) => fn,
}));

// Mock @react-pdf/renderer to avoid web-specific API errors in tests
vi.mock('@react-pdf/renderer', () => ({
  Document: ({ children }: { children: React.ReactNode }) => <div data-testid="pdf-document">{children}</div>,
  Page: ({ children }: { children: React.ReactNode }) => <div data-testid="pdf-page">{children}</div>,
  View: ({ children }: { children: React.ReactNode }) => <div data-testid="pdf-view">{children}</div>,
  Text: ({ children }: { children: React.ReactNode }) => <span data-testid="pdf-text">{children}</span>,
  StyleSheet: { create: (styles: unknown) => styles },
  PDFViewer: ({ children }: { children: React.ReactNode }) => <div data-testid="pdf-viewer">{children}</div>,
  PDFDownloadLink: ({ children, fileName }: { children: React.ReactNode | ((props: { loading: boolean }) => React.ReactNode); fileName: string }) => (
    <div data-testid={`pdf-download-${fileName}`}>
      {typeof children === 'function' ? children({ loading: false }) : children}
    </div>
  ),
}));

// Import components AFTER mocks are set up
import PlanCard from './components/card/PlanCard';
import Filter from './components/filter/Filter';
import MyPlanContent from './components/content/MyPlanContent';
import PdfModal from './components/PDFModal/PdfModal';

/**
 * Test suite for the PlanCard component
 *
 * This suite tests the individual plan card component which displays
 * plan information, handles selection state, and manages user interactions.
 */
describe('PlanCard Component', () => {
  const mockOnSelect = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  /**
   * Tests for rendering plan information
   * Verifies that title, duration, cost, and body content display correctly
   */
  describe('Plan Information Display', () => {
    it('should render plan title correctly', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      expect(screen.getByText('Basic Accessibility Plan')).toBeInTheDocument();
    });

    it('should render plan duration', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      expect(screen.getByText('1 week')).toBeInTheDocument();
    });

    it('should display Free when cost tag is free', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      expect(screen.getByText('Free')).toBeInTheDocument();
    });

    it('should display price amount when cost tag is not free', () => {
      render(<PlanCard plan={mockPlans[1]} onSelect={mockOnSelect} />);

      expect(screen.getByText('$99')).toBeInTheDocument();
    });

    it('should render plan body in details section', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      const detailsToggle = screen.getByText('More Details');
      fireEvent.click(detailsToggle);

      expect(
        screen.getByText(/Learn the basics of accessibility/i)
      ).toBeInTheDocument();
    });

    it('should render community tags when available', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      const detailsToggle = screen.getByText('More Details');
      fireEvent.click(detailsToggle);

      expect(screen.getByText('Beginners')).toBeInTheDocument();
      expect(screen.getByText('Students')).toBeInTheDocument();
    });
  });

  /**
   * Tests for selection state styling
   * Verifies that selected and unselected states have correct visual indicators
   */
  describe('Selection State Styling', () => {
    it('should apply ring styling when selected', () => {
      const { container } = render(
        <PlanCard
          plan={mockPlans[0]}
          isSelected={true}
          onSelect={mockOnSelect}
        />
      );

      const card = container.firstChild as HTMLElement;
      expect(card.className).toMatch(/ring-2/);
      expect(card.className).toMatch(/ring-\[#86CAEF\]/);
    });

    it('should not apply ring styling when not selected', () => {
      const { container } = render(
        <PlanCard
          plan={mockPlans[0]}
          isSelected={false}
          onSelect={mockOnSelect}
        />
      );

      const card = container.firstChild as HTMLElement;
      expect(card.className).not.toMatch(/ring-2/);
    });

    it('should not apply ring styling when isSelected is undefined', () => {
      const { container } = render(
        <PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />
      );

      const card = container.firstChild as HTMLElement;
      expect(card.className).not.toMatch(/ring-2/);
    });
  });

  /**
   * Tests for button text and interaction
   * Verifies button displays correct text based on selection state
   */
  describe('Selection Button', () => {
    it('should show Add to Plan when not selected', () => {
      render(
        <PlanCard
          plan={mockPlans[0]}
          isSelected={false}
          onSelect={mockOnSelect}
        />
      );

      expect(screen.getByText('Add to Plan')).toBeInTheDocument();
    });

    it('should show Remove from Plan when selected', () => {
      render(
        <PlanCard
          plan={mockPlans[0]}
          isSelected={true}
          onSelect={mockOnSelect}
        />
      );

      expect(screen.getByText('Remove from Plan')).toBeInTheDocument();
    });

    it('should call onSelect when button is clicked', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      const button = screen.getByText('Add to Plan');
      fireEvent.click(button);

      expect(mockOnSelect).toHaveBeenCalledWith(mockPlans[0]);
      expect(mockOnSelect).toHaveBeenCalledTimes(1);
    });

    it('should not throw error when onSelect is undefined', () => {
      render(<PlanCard plan={mockPlans[0]} />);

      const button = screen.getByText('Add to Plan');
      expect(() => fireEvent.click(button)).not.toThrow();
    });
  });

  /**
   * Tests for details expansion
   * Verifies the expandable details section works correctly
   */
  describe('Details Section', () => {
    it('should expand details section when clicked', () => {
      const { container } = render(
        <PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />
      );

      const detailsElement = container.querySelector('details');
      expect(detailsElement).not.toHaveAttribute('open');

      const summary = screen.getByText('More Details');
      fireEvent.click(summary);

      expect(detailsElement).toHaveAttribute('open');
    });

    it('should hide body text initially', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      const bodyText = screen.queryByText(/Learn the basics of accessibility/i);
      expect(bodyText).not.toBeVisible();
    });
  });

  /**
   * Tests for accessibility attributes
   * Verifies proper ARIA labels and semantic HTML
   */
  describe('Accessibility Features', () => {
    it('should have aria-label on main card element', () => {
      const { container } = render(
        <PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />
      );

      const card = container.firstChild as HTMLElement;
      expect(card).toHaveAttribute('aria-label', 'Basic Accessibility Plan');
    });

    it('should have tabIndex for keyboard navigation', () => {
      const { container } = render(
        <PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />
      );

      const card = container.firstChild as HTMLElement;
      expect(card).toHaveAttribute('tabIndex', '0');
    });

    it('should have aria-label on cost element', () => {
      render(<PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />);

      const costElement = screen.getByLabelText('Free');
      expect(costElement).toBeInTheDocument();
    });
  });

  /**
   * Tests for styling classes
   * Verifies correct Tailwind CSS classes are applied
   */
  describe('Styling Classes', () => {
    it('should have correct background color classes', () => {
      const { container } = render(
        <PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />
      );

      const card = container.firstChild as HTMLElement;
      expect(card.className).toMatch(/bg-\[#d4e9f2\]/);
      expect(card.className).toMatch(/dark:bg-\[#172627\]/);
    });

    it('should have correct spacing classes', () => {
      const { container } = render(
        <PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />
      );

      const card = container.firstChild as HTMLElement;
      expect(card.className).toMatch(/px-6/);
      expect(card.className).toMatch(/py-8/);
      expect(card.className).toMatch(/mb-8/);
    });

    it('should use flex layout', () => {
      const { container } = render(
        <PlanCard plan={mockPlans[0]} onSelect={mockOnSelect} />
      );

      const card = container.firstChild as HTMLElement;
      expect(card.className).toMatch(/flex/);
      expect(card.className).toMatch(/flex-col/);
    });
  });
});

/**
 * Test suite for the Filter component
 *
 * This suite tests the filter button group component which allows
 * users to select and deselect filter options for plan filtering.
 */
describe('Filter Component', () => {
  const mockOnCheck = vi.fn();
  const items = ['Free', 'Paid', 'Premium'];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  /**
   * Tests for basic rendering
   * Verifies filter title and items display correctly
   */
  describe('Filter Rendering', () => {
    it('should render filter title', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      expect(screen.getByText('Cost')).toBeInTheDocument();
    });

    it('should render all filter items', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      items.forEach((item) => {
        expect(screen.getByText(item)).toBeInTheDocument();
      });
    });

    it('should render correct number of filter buttons', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(items.length);
    });
  });

  /**
   * Tests for filter selection styling
   * Verifies selected and unselected states have correct visual indicators
   */
  describe('Selection Styling', () => {
    it('should apply selected styling to selected item', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={['Free']}
        />
      );

      const freeButton = screen.getByText('Free');
      expect(freeButton.className).toMatch(/bg-blue-500/);
      expect(freeButton.className).toMatch(/text-white/);
    });

    it('should apply unselected styling to unselected items', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={['Free']}
        />
      );

      const paidButton = screen.getByText('Paid');
      expect(paidButton.className).toMatch(/bg-gray-500\/35/);
      expect(paidButton.className).not.toMatch(/bg-blue-500/);
    });

    it('should apply unselected styling when no items selected', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      items.forEach((item) => {
        const button = screen.getByText(item);
        expect(button.className).toMatch(/bg-gray-500\/35/);
      });
    });

    it('should apply selected styling to multiple selected items', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={['Free', 'Paid']}
        />
      );

      const freeButton = screen.getByText('Free');
      const paidButton = screen.getByText('Paid');

      expect(freeButton.className).toMatch(/bg-blue-500/);
      expect(paidButton.className).toMatch(/bg-blue-500/);
    });
  });

  /**
   * Tests for filter interaction
   * Verifies click events trigger the onCheck callback correctly
   */
  describe('Filter Interaction', () => {
    it('should call onCheck when filter button is clicked', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      const freeButton = screen.getByText('Free');
      fireEvent.click(freeButton);

      expect(mockOnCheck).toHaveBeenCalledWith('Free');
      expect(mockOnCheck).toHaveBeenCalledTimes(1);
    });

    it('should call onCheck with correct value for each button', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      items.forEach((item) => {
        const button = screen.getByText(item);
        fireEvent.click(button);
        expect(mockOnCheck).toHaveBeenCalledWith(item);
      });

      expect(mockOnCheck).toHaveBeenCalledTimes(items.length);
    });

    it('should allow clicking selected items', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={['Free']}
        />
      );

      const freeButton = screen.getByText('Free');
      fireEvent.click(freeButton);

      expect(mockOnCheck).toHaveBeenCalledWith('Free');
    });
  });

  /**
   * Tests for layout and styling
   * Verifies correct Tailwind CSS classes are applied
   */
  describe('Layout and Styling', () => {
    it('should use flex layout for container', () => {
      const { container } = render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      const filterContainer = container.firstChild as HTMLElement;
      expect(filterContainer.className).toMatch(/flex/);
      expect(filterContainer.className).toMatch(/flex-col/);
    });

    it('should have proper spacing between filter items', () => {
      const { container } = render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      const itemsContainer = container.querySelector('.flex-wrap');
      expect(itemsContainer?.className).toMatch(/gap-3/);
    });

    it('should have correct title styling', () => {
      render(
        <Filter
          title="Cost"
          items={items}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      const title = screen.getByText('Cost');
      expect(title.className).toMatch(/text-xl/);
    });
  });

  /**
   * Tests for edge cases
   * Verifies component handles unusual inputs gracefully
   */
  describe('Edge Cases', () => {
    it('should handle empty items array', () => {
      render(
        <Filter
          title="Cost"
          items={[]}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      expect(screen.getByText('Cost')).toBeInTheDocument();
      const buttons = screen.queryAllByRole('button');
      expect(buttons).toHaveLength(0);
    });

    it('should handle single item', () => {
      render(
        <Filter
          title="Cost"
          items={['Free']}
          onCheck={mockOnCheck}
          selectedItems={[]}
        />
      );

      expect(screen.getByText('Free')).toBeInTheDocument();
      const buttons = screen.getAllByRole('button');
      expect(buttons).toHaveLength(1);
    });
  });
});

/**
 * Test suite for the MyPlanContent component
 *
 * This suite tests the main content component which manages plan display,
 * search functionality, filtering, and plan selection state.
 */
describe('MyPlanContent Component', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset to clean state with empty search params for all tests
    vi.mocked(useSearchParams).mockReturnValue(
      new URLSearchParams() as unknown as ReadonlyURLSearchParams
    );
    vi.mocked(useRouter).mockReturnValue({
      replace: vi.fn(),
    } as unknown as AppRouterInstance);
  });

  afterEach(() => {
    cleanup();
  });

  /**
   * Tests for initial rendering
   * Verifies component displays plans and UI elements correctly
   */
  describe('Initial Rendering', () => {
    it('should render all plans initially', () => {
      render(<MyPlanContent plans={mockPlans} />);

      expect(screen.getByText('Basic Accessibility Plan')).toBeInTheDocument();
      expect(
        screen.getByText('Advanced Web Accessibility')
      ).toBeInTheDocument();
      expect(screen.getByText('Quick ARIA Guide')).toBeInTheDocument();
      expect(screen.getByText('Screen Reader Testing')).toBeInTheDocument();
    });

    it('should render search input', () => {
      render(<MyPlanContent plans={mockPlans} />);

      expect(screen.getByPlaceholderText('Search plans')).toBeInTheDocument();
    });

    it('should render show filters button', () => {
      render(<MyPlanContent plans={mockPlans} />);

      expect(screen.getByText('Show Filters')).toBeInTheDocument();
    });

    it('should not show filters section initially', () => {
      render(<MyPlanContent plans={mockPlans} />);

      expect(screen.queryByText('Filters')).not.toBeInTheDocument();
    });

    it('should not show My Plan section initially', () => {
      render(<MyPlanContent plans={mockPlans} />);

      expect(screen.queryByText('My Plan')).not.toBeInTheDocument();
    });
  });

  /**
   * Tests for filter visibility toggle
   * Verifies show/hide filters button functionality
   */
  describe('Filter Visibility Toggle', () => {
    it('should show filters section when Show Filters is clicked', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const showButton = screen.getByText('Show Filters');
      fireEvent.click(showButton);

      expect(screen.getByText('Filters')).toBeInTheDocument();
    });

    it('should change button text to Hide Filters when filters are shown', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const showButton = screen.getByText('Show Filters');
      fireEvent.click(showButton);

      expect(screen.getByText('Hide Filters')).toBeInTheDocument();
      expect(screen.queryByText('Show Filters')).not.toBeInTheDocument();
    });

    it('should hide filters section when Hide Filters is clicked', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const showButton = screen.getByText('Show Filters');
      fireEvent.click(showButton);

      const hideButton = screen.getByText('Hide Filters');
      fireEvent.click(hideButton);

      expect(screen.queryByText('Filters')).not.toBeInTheDocument();
    });

    it('should render all filter categories when filters are shown', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      expect(screen.getByText('Cost')).toBeInTheDocument();
      expect(screen.getByText('Community')).toBeInTheDocument();
      expect(screen.getByText('Duration')).toBeInTheDocument();
    });
  });

  /**
   * Tests for search functionality
   * Verifies search input filters plans correctly
   */
  describe('Search Functionality', () => {
    it('should filter plans by search query from URL params', () => {
      const mockSearchParams = new URLSearchParams('query=basic');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      render(<MyPlanContent plans={mockPlans} />);

      expect(screen.getByText('Basic Accessibility Plan')).toBeInTheDocument();
      expect(
        screen.queryByText('Advanced Web Accessibility')
      ).not.toBeInTheDocument();
      expect(screen.queryByText('Quick ARIA Guide')).not.toBeInTheDocument();
    });

    it('should update URL when search input changes', () => {
      const mockReplace = vi.fn();
      vi.mocked(useRouter).mockReturnValue({
        replace: mockReplace,
      } as unknown as AppRouterInstance);

      render(<MyPlanContent plans={mockPlans} />);

      const searchInput = screen.getByPlaceholderText('Search plans');
      fireEvent.change(searchInput, { target: { value: 'advanced' } });

      expect(mockReplace).toHaveBeenCalledWith('/my-plan?query=advanced', {
        scroll: false,
      });
    });

    it('should remove query param when search is cleared', () => {
      // Start with a search query in the URL
      const mockSearchParams = new URLSearchParams('query=test');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      const mockReplace = vi.fn();
      vi.mocked(useRouter).mockReturnValue({
        replace: mockReplace,
      } as unknown as AppRouterInstance);

      render(<MyPlanContent plans={mockPlans} />);

      const searchInput = screen.getByPlaceholderText('Search plans');

      // Clear the search input
      fireEvent.change(searchInput, { target: { value: '' } });

      // Should be called to remove the query param
      expect(mockReplace).toHaveBeenCalledWith('/my-plan?', { scroll: false });
    });

    it('should search case-insensitively', () => {
      const mockSearchParams = new URLSearchParams('query=BASIC');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      render(<MyPlanContent plans={mockPlans} />);

      expect(screen.getByText('Basic Accessibility Plan')).toBeInTheDocument();
    });

    it('should use startsWith for search matching', () => {
      const mockSearchParams = new URLSearchParams('query=adv');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      render(<MyPlanContent plans={mockPlans} />);

      expect(
        screen.getByText('Advanced Web Accessibility')
      ).toBeInTheDocument();
      expect(
        screen.queryByText('Basic Accessibility Plan')
      ).not.toBeInTheDocument();
    });
  });

  /**
   * Tests for plan selection
   * Verifies adding and removing plans from My Plan section
   */
  describe('Plan Selection', () => {
    it('should add plan to My Plan section when Add to Plan is clicked', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      expect(screen.getByText('My Plan')).toBeInTheDocument();
    });

    it('should show selected plan in My Plan list', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      const myPlanSection = screen.getByText('My Plan').closest('div');
      expect(myPlanSection).toHaveTextContent('Basic Accessibility Plan');
    });

    it('should change button text to Remove from Plan when plan is selected', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      expect(screen.getByText('Remove from Plan')).toBeInTheDocument();
    });

    it('should remove plan from My Plan when Remove from Plan is clicked', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      const removeButton = screen.getByText('Remove from Plan');
      fireEvent.click(removeButton);

      expect(screen.queryByText('My Plan')).not.toBeInTheDocument();
    });

    it('should allow multiple plans to be selected', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);
      fireEvent.click(addButtons[1]);

      const myPlanSection = screen.getByText('My Plan').closest('div');
      expect(myPlanSection).toHaveTextContent('Basic Accessibility Plan');
      expect(myPlanSection).toHaveTextContent('Advanced Web Accessibility');
    });

    it('should display Save My Plan button when plans are selected', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      expect(screen.getByText('Save My Plan')).toBeInTheDocument();
    });
  });

  /**
   * Tests for filter functionality
   * Verifies filtering plans by cost, community, and duration
   */
  describe('Filter Functionality', () => {
    it('should filter plans by cost tag', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Get the Cost filter section and click the Free button
      const costSection = screen.getByText('Cost').parentElement;
      const freeButton = Array.from(
        costSection?.querySelectorAll('button') || []
      ).find((btn) => btn.textContent === 'Free') as HTMLElement;
      fireEvent.click(freeButton);

      expect(screen.getByText('Basic Accessibility Plan')).toBeInTheDocument();
      expect(screen.getByText('Quick ARIA Guide')).toBeInTheDocument();
      expect(
        screen.queryByText('Advanced Web Accessibility')
      ).not.toBeInTheDocument();
    });

    it('should filter plans by community', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Get the Community filter section and click the Developers button
      const communitySection = screen.getByText('Community').parentElement;
      const developersButton = Array.from(
        communitySection?.querySelectorAll('button') || []
      ).find((btn) => btn.textContent === 'Developers') as HTMLElement;
      fireEvent.click(developersButton);

      expect(
        screen.getByText('Advanced Web Accessibility')
      ).toBeInTheDocument();
      expect(screen.getByText('Quick ARIA Guide')).toBeInTheDocument();
      expect(screen.getByText('Screen Reader Testing')).toBeInTheDocument();
      expect(
        screen.queryByText('Basic Accessibility Plan')
      ).not.toBeInTheDocument();
    });

    it('should filter plans by duration', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Get the Duration filter section and click the 1 week button
      const durationSection = screen.getByText('Duration').parentElement;
      const oneWeekButton = Array.from(
        durationSection?.querySelectorAll('button') || []
      ).find((btn) => btn.textContent === '1 week') as HTMLElement;
      fireEvent.click(oneWeekButton);

      expect(screen.getByText('Basic Accessibility Plan')).toBeInTheDocument();
      expect(
        screen.queryByText('Advanced Web Accessibility')
      ).not.toBeInTheDocument();
    });

    it('should apply multiple filters with AND logic', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Get the Cost filter section and click Free
      const costSection = screen.getByText('Cost').parentElement;
      const freeButton = Array.from(
        costSection?.querySelectorAll('button') || []
      ).find((btn) => btn.textContent === 'Free') as HTMLElement;
      fireEvent.click(freeButton);

      // Get the Community filter section and click Developers
      const communitySection = screen.getByText('Community').parentElement;
      const developersButton = Array.from(
        communitySection?.querySelectorAll('button') || []
      ).find((btn) => btn.textContent === 'Developers') as HTMLElement;
      fireEvent.click(developersButton);

      // Only Quick ARIA Guide is both Free and for Developers
      expect(screen.getByText('Quick ARIA Guide')).toBeInTheDocument();
      expect(
        screen.queryByText('Advanced Web Accessibility')
      ).not.toBeInTheDocument();
    });

    it('should remove filter when clicked again', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Get the Cost filter section
      const costSection = screen.getByText('Cost').parentElement;
      const freeButton = Array.from(
        costSection?.querySelectorAll('button') || []
      ).find((btn) => btn.textContent === 'Free') as HTMLElement;
      fireEvent.click(freeButton);

      // All plans should be hidden except free ones
      expect(
        screen.queryByText('Advanced Web Accessibility')
      ).not.toBeInTheDocument();

      // Click again to remove filter
      fireEvent.click(freeButton);

      // All plans should be visible again
      expect(
        screen.getByText('Advanced Web Accessibility')
      ).toBeInTheDocument();
    });
  });

  /**
   * Tests for empty states
   * Verifies correct messaging when no plans match criteria
   */
  describe('Empty States', () => {
    it('should show No Plans Found when plans array is empty', () => {
      render(<MyPlanContent plans={[]} />);

      expect(screen.getByText('No Plans Found')).toBeInTheDocument();
    });

    it('should show No results found message with search query', () => {
      const mockSearchParams = new URLSearchParams('query=nonexistent');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      render(<MyPlanContent plans={mockPlans} />);

      expect(
        screen.getByText('No results found for "nonexistent"')
      ).toBeInTheDocument();
    });

    it('should not show any plan cards when search returns no results', () => {
      const mockSearchParams = new URLSearchParams('query=xyz');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      render(<MyPlanContent plans={mockPlans} />);

      expect(
        screen.queryByText('Basic Accessibility Plan')
      ).not.toBeInTheDocument();
      expect(
        screen.queryByText('Advanced Web Accessibility')
      ).not.toBeInTheDocument();
    });
  });

  /**
   * Tests for filter options generation
   * Verifies unique filter values are computed correctly
   */
  describe('Filter Options Generation', () => {
    it('should generate unique community options', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Query within the Community filter section only
      const communitySection = screen.getByText('Community').parentElement;
      const buttons = communitySection?.querySelectorAll('button') || [];

      const buttonTexts = Array.from(buttons).map((btn) => btn.textContent);

      expect(buttonTexts).toContain('Beginners');
      expect(buttonTexts).toContain('Students');
      expect(buttonTexts).toContain('Developers');
      expect(buttonTexts).toContain('Designers');
      expect(buttonTexts).toContain('QA Engineers');
    });

    it('should generate unique duration options', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Query within the Duration filter section only
      const durationSection = screen.getByText('Duration').parentElement;
      const buttons = durationSection?.querySelectorAll('button') || [];

      const buttonTexts = Array.from(buttons).map((btn) => btn.textContent);

      expect(buttonTexts).toContain('1 week');
      expect(buttonTexts).toContain('1 month');
      expect(buttonTexts).toContain('3 days');
      expect(buttonTexts).toContain('2 weeks');
    });

    it('should generate unique cost tag options', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      const filterSection = screen.getByText('Cost').closest('div');
      expect(filterSection).toHaveTextContent('Free');
      expect(filterSection).toHaveTextContent('Paid');
    });

    it('should sort community options alphabetically', () => {
      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      const communitySection = screen.getByText('Community').closest('div');
      const buttons = communitySection?.querySelectorAll('button');
      const labels = Array.from(buttons || []).map((b) => b.textContent);

      // Verify alphabetical order
      const sorted = [...labels].sort();
      expect(labels).toEqual(sorted);
    });
  });

  /**
   * Tests for layout and styling
   * Verifies correct Tailwind CSS classes are applied
   */
  describe('Layout and Styling', () => {
    it('should use masonry columns layout for plan cards', () => {
      const { container } = render(<MyPlanContent plans={mockPlans} />);

      const cardsContainer = container.querySelector('.columns-1');
      expect(cardsContainer).toBeInTheDocument();
    });

    it('should have responsive column classes', () => {
      const { container } = render(<MyPlanContent plans={mockPlans} />);

      const cardsContainer = container.querySelector('.columns-1');
      expect(cardsContainer?.className).toMatch(/columns-1/);
      expect(cardsContainer?.className).toMatch(/md:columns-2/);
      expect(cardsContainer?.className).toMatch(/lg:columns-3/);
      expect(cardsContainer?.className).toMatch(/2xl:columns-4/);
    });

    it('should have proper spacing between cards', () => {
      const { container } = render(<MyPlanContent plans={mockPlans} />);

      const cardsContainer = container.querySelector('.columns-1');
      expect(cardsContainer?.className).toMatch(/gap-8/);
    });

    it('should have top margin on cards container', () => {
      const { container } = render(<MyPlanContent plans={mockPlans} />);

      const cardsContainer = container.querySelector('.columns-1');
      expect(cardsContainer?.className).toMatch(/mt-12/);
    });
  });

  /**
   * Tests for search and filter interaction
   * Verifies search and filters work together correctly
   */
  describe('Search and Filter Interaction', () => {
    it('should apply both search and filter criteria', () => {
      const mockSearchParams = new URLSearchParams('query=basic');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));

      // Get the Cost filter section and click Free
      const costSection = screen.getByText('Cost').parentElement;
      const freeButton = Array.from(
        costSection?.querySelectorAll('button') || []
      ).find((btn) => btn.textContent === 'Free') as HTMLElement;
      fireEvent.click(freeButton);

      // Should only show "Basic Accessibility Plan" (matches search "basic" + free)
      expect(screen.getByText('Basic Accessibility Plan')).toBeInTheDocument();
      expect(
        screen.queryByText('Advanced Web Accessibility')
      ).not.toBeInTheDocument();
      expect(screen.queryByText('Quick ARIA Guide')).not.toBeInTheDocument();
    });

    it('should show no results when search and filter have no matches', () => {
      const mockSearchParams = new URLSearchParams('query=basic');
      vi.mocked(useSearchParams).mockReturnValue(
        mockSearchParams as unknown as ReadonlyURLSearchParams
      );

      render(<MyPlanContent plans={mockPlans} />);

      fireEvent.click(screen.getByText('Show Filters'));
      fireEvent.click(screen.getByText('Paid'));

      expect(
        screen.getByText('No results found for "basic"')
      ).toBeInTheDocument();
    });
  });

  /**
   * Tests for My Plan section
   * Verifies the selected plans display and interaction
   */
  describe('My Plan Section', () => {
    it('should render My Plan section title when plans are selected', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      expect(
        screen.getByRole('heading', { name: /My Plan/i })
      ).toBeInTheDocument();
    });

    it('should render selected plans as list items', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);
      fireEvent.click(addButtons[1]);

      const listItems = screen.getAllByRole('listitem');
      expect(listItems).toHaveLength(2);
    });

    it('should have proper background styling for My Plan section', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      const myPlanSection = screen.getByText('My Plan').closest('div');
      expect(myPlanSection?.className).toMatch(/bg-\[#d4e9f2\]/);
      expect(myPlanSection?.className).toMatch(/dark:bg-\[#172627\]/);
    });

    // Save Plan button reveals Save My Plan button
    it('should display Save My Plan button when plans are selected', () => {
      render(<MyPlanContent plans={mockPlans} />);

      const addButtons = screen.getAllByText('Add to Plan');
      fireEvent.click(addButtons[0]);

      expect(screen.getByRole('button', { name: /Save My Plan/i })).toBeInTheDocument();
    });
  });

  /**
   * Tests for PDF Modal functionality
   * Verifies PDF generation, modal display, and PDF download
   */
  describe('PDF Modal', () => {
    // Modal should not render when closed
    it('should not render modal when isOpen is false', () => {
      const { container } = render(
        <PdfModal isOpen={false} onClose={vi.fn()} pdffile={mockPlans} />
      );

      expect(container.firstChild).toBeNull();
    });

    // Modal should display when opened with selected plans
    it('should render modal when isOpen is true', () => {
      render(
        <PdfModal isOpen={true} onClose={vi.fn()} pdffile={mockPlans.slice(0, 2)} />
      );

      expect(
        screen.getByRole('heading', { name: /My Accessibility Plan/i })
      ).toBeInTheDocument();
    });

    // Close button should call onClose handler
    it('should call onClose when close button is clicked', async () => {
      const mockOnClose = vi.fn();
      render(
        <PdfModal isOpen={true} onClose={mockOnClose} pdffile={mockPlans} />
      );

      const closeButton = screen.getByLabelText('Close modal');
      await userEvent.click(closeButton);

      expect(mockOnClose).toHaveBeenCalled();
    });

    // Close button at bottom should also close modal
    it('should close modal when bottom Close button is clicked', async () => {
      const mockOnClose = vi.fn();
      render(
        <PdfModal isOpen={true} onClose={mockOnClose} pdffile={mockPlans} />
      );

      const closeButtons = screen.getAllByRole('button', { name: /Close/i });
      await userEvent.click(closeButtons[0]);

      expect(mockOnClose).toHaveBeenCalled();
    });

    // Download button should be present and initially not loading
    it('should display Download PDF button', () => {
      render(
        <PdfModal isOpen={true} onClose={vi.fn()} pdffile={mockPlans} />
      );

      expect(
        screen.getByRole('button', { name: /Download PDF/i })
      ).toBeInTheDocument();
    });

    // Modal should render with footer containing buttons
    it('should render modal footer with action buttons', () => {
      render(
        <PdfModal isOpen={true} onClose={vi.fn()} pdffile={mockPlans} />
      );

      const closeButtons = screen.getAllByRole('button', { name: /Close/i });
      const downloadButton = screen.getByRole('button', { name: /Download PDF/i });

      expect(closeButtons.length).toBeGreaterThan(0);
      expect(downloadButton).toBeInTheDocument();
    });
  });
});
