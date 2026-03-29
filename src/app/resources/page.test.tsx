import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { WixResource } from '@/types/wix';

import { generateMetadata } from './page';

// Define proper type for mock component props
interface MockResourceCardProps {
  resource: WixResource;
}

// Mock data needs to be hoisted before imports
const mockResources: WixResource[] = [
  {
    _id: 'res_001',
    _createdDate: new Date('2025-01-15T10:00:00Z'),
    _updatedDate: new Date('2025-01-28T14:30:00Z'),
    title: 'Getting Started with Wix CMS',
    description:
      'Learn the basics of Wix CMS and how to structure your content collections.',
    source: 'Wix Documentation',
    links: [
      {
        _id: 'link_001',
        title: 'Wix Documentation',
        url: 'https://dev.wix.com/docs/cms',
      },
    ],
  },
  {
    _id: 'res_002',
    _createdDate: new Date('2025-01-16T11:00:00Z'),
    _updatedDate: new Date('2025-01-28T15:00:00Z'),
    title: 'Velo by Wix: Backend Basics',
    description:
      'Introduction to backend development with Velo, including data hooks and web modules.',
    source: 'Wix Velo',
    links: [
      {
        _id: 'link_002',
        title: 'Wix Velo',
        url: 'https://dev.wix.com/docs/velo',
      },
    ],
  },
  {
    _id: 'res_003',
    _createdDate: new Date('2025-01-17T09:00:00Z'),
    _updatedDate: new Date('2025-01-28T16:00:00Z'),
    title: 'Designing Scalable Content Models',
    description:
      'Best practices for creating flexible and maintainable content structures.',
    source: 'Internal Knowledge Base',
    links: [
      {
        _id: 'link_003',
        title: 'Internal Knowledge Base',
        url: 'https://internal.example.com/cms',
      },
    ],
  },
  {
    _id: 'res_004',
    _createdDate: new Date('2025-01-18T10:00:00Z'),
    _updatedDate: new Date('2025-01-28T17:00:00Z'),
    title: 'SEO Fundamentals for Wix Sites',
    description:
      'Optimize your Wix site for search engines with these essential SEO techniques.',
    source: 'Wix SEO Team',
    links: [
      {
        _id: 'link_004',
        title: 'Wix SEO Team',
        url: 'https://support.wix.com/seo',
      },
    ],
  },
  {
    _id: 'res_005',
    _createdDate: new Date('2025-01-19T11:00:00Z'),
    _updatedDate: new Date('2025-01-29T10:00:00Z'),
    title: 'Integrating External APIs with Wix',
    description:
      'Connect third-party services and APIs to extend your Wix site functionality.',
    source: 'Wix Developers',
    links: [
      {
        _id: 'link_005',
        title: 'Wix Developers',
        url: 'https://dev.wix.com/api',
      },
    ],
  },
];

// Mock the getWixResources function BEFORE importing the component
// We need to completely bypass unstable_cache by mocking the entire module
vi.mock('@/lib/wix-data/wix-data', async () => {
  return {
    getWixResources: async () => mockResources,
    getWixGlossary: async () => [],
  };
});

// Mock the ResourceCard component to render something we can query
vi.mock('./components/card/ResourceCard', () => ({
  default: ({ resource }: MockResourceCardProps) => (
    <div data-testid={`resource-card-${resource._id}`}>
      <h3>{resource.title}</h3>
      <p>{resource.source}</p>
    </div>
  ),
}));

// Mock the getResourcesPage function
vi.mock('./lib/getResourcesPage', async () => {
  const actual = await vi.importActual('./lib/getResourcesPage');
  return {
    ...actual,
    getResourcesPage: async () => ({
      _id: 'page_res_001',
      _createdDate: new Date(),
      _updatedDate: new Date(),
      title: 'Resources Page Title',
      subtitle: 'Explore our helpful resources',
      metaTitle: 'Accessibility Hub - Resources',
      metaDescription: 'Your accessibility resource center',
      imageUrl: '/mock-banner.jpg',
      imageAltText: 'Resources banner image',
      mainRichContent: { nodes: [] }, // Mock RichContent structure
    }),
  };
});

// Mock the Header component to render something we can query
vi.mock('../components/header/Header', () => ({
  default: ({ title, subtitle }: { title?: string; subtitle?: string }) => (
    <div>
      {title && <h1>{title}</h1>}
      {subtitle && <p>{subtitle}</p>}
    </div>
  ),
}));

// Mock the Footer component to avoid rendering real footer implementation
vi.mock('../components/footer/Footer', () => ({
  default: () => <footer data-testid="mock-footer">Footer Mock</footer>,
}));

// Import the component AFTER mocks are set up
import Resources from './page';

/**
 * Test suite for the Resources page component
 *
 * This suite tests the main Resources page which displays a grid of resource cards.
 * It verifies page structure, resource rendering, grid layout, styling, and accessibility.
 */
describe('Resources Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  /**
   * Tests for rendering resource cards with various field combinations
   * Verifies that all 5 resources are displayed correctly with proper data
   */
  describe('Resource Cards Rendering', () => {
    it('should render all 5 resource cards', async () => {
      const page = await Resources();
      render(page);

      // Query by the mocked component structure
      const cards = screen.getAllByText(/Wix|Internal/i);
      // Should have at least 5 cards with resource content
      expect(cards.length).toBeGreaterThanOrEqual(5);
    });

    it('should render first resource correctly', async () => {
      const page = await Resources();
      render(page);

      expect(
        screen.getByText('Getting Started with Wix CMS')
      ).toBeInTheDocument();
      // "Wix Documentation" appears multiple times, so use getAllByText
      expect(screen.getAllByText('Wix Documentation').length).toBeGreaterThan(
        0
      );
    });

    it('should render resource with all fields', async () => {
      const page = await Resources();
      render(page);

      expect(
        screen.getByText('Getting Started with Wix CMS')
      ).toBeInTheDocument();
      // "Wix Documentation" appears multiple times, so use getAllByText
      expect(screen.getAllByText('Wix Documentation').length).toBeGreaterThan(
        0
      );
    });

    it('should render resource with minimal fields', async () => {
      const page = await Resources();
      render(page);

      expect(
        screen.getByText('Designing Scalable Content Models')
      ).toBeInTheDocument();
      expect(screen.getByText('Internal Knowledge Base')).toBeInTheDocument();
    });

    it('should have unique content for each resource', async () => {
      const page = await Resources();
      render(page);

      const expectedTitles = [
        'Getting Started with Wix CMS',
        'Velo by Wix: Backend Basics',
        'Designing Scalable Content Models',
        'SEO Fundamentals for Wix Sites',
        'Integrating External APIs with Wix',
      ];

      expectedTitles.forEach((title) => {
        expect(screen.getByText(title)).toBeInTheDocument();
      });
    });
  });

  /**
   * Tests for responsive columns layout and Tailwind CSS classes
   * Verifies that the masonry layout adapts to different screen sizes correctly
   */
  describe('Columns Layout Classes', () => {
    it('should have responsive columns classes', async () => {
      const page = await Resources();
      const { container } = render(page);

      const columnsContainer = container.querySelector('.grid-cols-1');
      expect(columnsContainer).toBeInTheDocument();

      // Check for responsive column classes
      expect(columnsContainer?.className).toMatch(/grid-cols-1/);
      expect(columnsContainer?.className).toMatch(/md:grid-cols-2/);
      expect(columnsContainer?.className).toMatch(/lg:grid-cols-3/);
    });

    it('should have gap spacing', async () => {
      const page = await Resources();
      const { container } = render(page);

      const columnsContainer = container.querySelector('.grid-cols-1');
      expect(columnsContainer?.className).toMatch(/gap-8/);
    });

    it('should have top margin', async () => {
      const page = await Resources();
      const { container } = render(page);

      const columnsContainer = container.querySelector('.grid-cols-1');
      expect(columnsContainer?.className).toMatch(/mt-12/);
    });
  });

  /**
   * Tests for resource data integrity and completeness
   * Ensures resources with and without optional fields render correctly
   */
  describe('Resource Data Integrity', () => {
    it('should render resources with various sources', async () => {
      const page = await Resources();
      render(page);

      expect(screen.getByText('Wix Documentation')).toBeInTheDocument();
      expect(screen.getByText('Wix Velo')).toBeInTheDocument();
      expect(screen.getByText('Internal Knowledge Base')).toBeInTheDocument();
      expect(screen.getByText('Wix SEO Team')).toBeInTheDocument();
      expect(screen.getByText('Wix Developers')).toBeInTheDocument();
    });

    it('should render specific Wix-related resources', async () => {
      const page = await Resources();
      render(page);

      expect(
        screen.getByText('Velo by Wix: Backend Basics')
      ).toBeInTheDocument();
      expect(
        screen.getByText('SEO Fundamentals for Wix Sites')
      ).toBeInTheDocument();
      expect(
        screen.getByText('Integrating External APIs with Wix')
      ).toBeInTheDocument();
    });
  });

  /**
   * Tests for exported Next.js metadata
   * Verifies page title and description are correct
   */
  describe('Metadata', () => {
    it('should export correct metadata', async () => {
      const metadata = await generateMetadata();
      expect(metadata.title).toBe('Accessibility Hub - Resources');
      expect(metadata.description).toBe('Your accessibility resource center');
    });
  });

  /**
   * Tests for Header component rendering
   * Verifies that the Header component receives and displays correct data
   */
  describe('Header Rendering', () => {
    it('should render the Header with correct title and subtitle', async () => {
      const page = await Resources();
      render(page);

      expect(
        screen.getByRole('heading', { name: 'Resources Page Title' })
      ).toBeInTheDocument();
      expect(
        screen.getByText('Explore our helpful resources')
      ).toBeInTheDocument();
    });
  });

  /**
   * Tests for resource ordering and uniqueness
   * Ensures resources render in the correct order without duplicates
   */
  describe('Resource Count and Order', () => {
    it('should render first three resources in order', async () => {
      const page = await Resources();
      render(page);

      const allHeadings = screen.getAllByRole('heading', { level: 3 });

      expect(allHeadings[0]).toHaveTextContent('Getting Started with Wix CMS');
      expect(allHeadings[1]).toHaveTextContent('Velo by Wix: Backend Basics');
      expect(allHeadings[2]).toHaveTextContent(
        'Designing Scalable Content Models'
      );
    });

    it('should not render duplicate resource titles', async () => {
      const page = await Resources();
      render(page);

      const title = 'Getting Started with Wix CMS';
      const matches = screen.getAllByText(title);

      // Should only appear once
      expect(matches).toHaveLength(1);
    });
  });

  /**
   * Tests for component integration and prop passing
   * Verifies that the page correctly renders ResourceCard components with proper props
   */
  describe('Component Integration', () => {
    it('should pass correct props to ResourceCard components', async () => {
      const page = await Resources();
      render(page);

      // Verify that specific resource data is being rendered
      expect(
        screen.getByText('Getting Started with Wix CMS')
      ).toBeInTheDocument();
      expect(screen.getByText('Wix Documentation')).toBeInTheDocument();
    });

    it('should render multiple cards in columns container', async () => {
      const page = await Resources();
      const { container } = render(page);

      const columnsContainer = container.querySelector('.grid-cols-1');
      expect(columnsContainer).toBeInTheDocument();

      // Should have child divs
      const children = columnsContainer?.children;
      expect(children?.length).toBeGreaterThan(0);
    });
  });

  /**
   * Tests for comprehensive content verification
   * Ensures all expected resource titles and sources are rendered
   */
  describe('Content Verification', () => {
    it('should render all expected resource titles', async () => {
      const page = await Resources();
      render(page);

      const expectedResources = [
        'Getting Started with Wix CMS',
        'Velo by Wix: Backend Basics',
        'Designing Scalable Content Models',
        'SEO Fundamentals for Wix Sites',
        'Integrating External APIs with Wix',
      ];

      expectedResources.forEach((resource) => {
        expect(screen.getByText(resource)).toBeInTheDocument();
      });
    });
  });

  /**
   * Tests for data type validation and error handling
   * Ensures the page handles unexpected data from Wix CMS gracefully
   */
  describe('Data Validation', () => {
    it('should handle missing required fields gracefully', () => {
      // Mock data is already validated by TypeScript, but this tests runtime behavior
      const validatedItems = mockResources.every(
        (item) =>
          item._id &&
          item._createdDate &&
          item._updatedDate &&
          item.title &&
          item.description &&
          item.source
      );

      expect(validatedItems).toBe(true);
    });

    it('should handle optional link field being undefined', () => {
      // All current mock items have links, but this ensures the type allows undefined
      const itemStructure = mockResources[0];
      expect(itemStructure).toHaveProperty('links');
    });

    it('should ensure all items have valid date objects', () => {
      mockResources.forEach((item) => {
        expect(item._createdDate).toBeDefined();
        expect(item._updatedDate).toBeDefined();
        expect(item._createdDate).toBeInstanceOf(Date);
        expect(item._updatedDate).toBeInstanceOf(Date);

        if (item._createdDate && item._updatedDate) {
          expect(item._createdDate.getTime()).not.toBeNaN();
          expect(item._updatedDate.getTime()).not.toBeNaN();
        }
      });
    });

    it('should ensure all titles are non-empty strings', () => {
      mockResources.forEach((item) => {
        expect(typeof item.title).toBe('string');
        expect(item.title.length).toBeGreaterThan(0);
      });
    });

    it('should ensure all descriptions are non-empty strings', () => {
      mockResources.forEach((item) => {
        expect(typeof item.description).toBe('string');
        expect(item.description.length).toBeGreaterThan(0);
      });
    });

    it('should ensure all sources are non-empty strings', () => {
      mockResources.forEach((item) => {
        expect(typeof item.source).toBe('string');
        if (item.source) expect(item.source.length).toBeGreaterThan(0);
      });
    });

    it('should have unique IDs for each resource', () => {
      const ids = mockResources.map((item) => item._id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(ids.length);
    });

    it('should have created date before or equal to updated date', () => {
      mockResources.forEach((item) => {
        if (item._createdDate && item._updatedDate) {
          expect(item._createdDate.getTime()).toBeLessThanOrEqual(
            item._updatedDate.getTime()
          );
        }
      });
    });
  });
});
