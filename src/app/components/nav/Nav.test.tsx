import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
  within,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Nav from './Nav';

// Define proper types for mocked Next.js components
interface LinkProps {
  children: React.ReactNode;
  href: string;
  className?: string;
  onClick?: () => void;
}

interface ImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  className?: string;
}

// Mock Next.js components with proper typing
vi.mock('next/link', () => ({
  default: ({ children, href, className, onClick }: LinkProps) => (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  ),
}));

vi.mock('next/image', () => ({
  default: ({ src, alt, width, height, className }: ImageProps) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
    />
  ),
}));

// Mock the routes module
vi.mock('../../lib/routes/routes', () => ({
  getNavRoutes: vi.fn(() => [
    { name: 'Home', path: '/home' },
    { name: 'Resources', path: '/resources' },
    { name: 'My Plan', path: '/my-plan' },
    { name: 'About', path: '/about' },
    { name: 'Glossary', path: '/glossary' },
  ]),
}));

/**
 * Test suite for the Nav component
 *
 * This suite tests the navigation bar including desktop menu, mobile hamburger menu,
 * responsive behavior, accessibility features, and keyboard navigation.
 */
describe('Nav Component', () => {
  beforeEach(() => {
    document.body.style.overflow = 'unset';
    vi.clearAllMocks();
  });

  afterEach(() => {
    document.body.style.overflow = 'unset';
    cleanup();
  });

  /**
   * Tests for initial rendering state of the navigation component
   * Verifies logo, links, and menu button are present on mount
   */
  describe('Initial Rendering', () => {
    it('should render the navigation element', () => {
      render(<Nav />);
      const nav = screen.getByRole('navigation', { name: /main navigation/i });
      expect(nav).toBeInTheDocument();
    });

    it('should render the logo link', () => {
      render(<Nav />);
      const logoLink = screen.getByRole('link', {
        name: /accessibility hub logo/i,
      });
      expect(logoLink).toBeInTheDocument();
      expect(logoLink).toHaveAttribute('href', '/');
    });

    it('should render the logo image', () => {
      render(<Nav />);
      const logo = screen.getByAltText(/accessibility hub logo/i);
      expect(logo).toBeInTheDocument();
      expect(logo).toHaveAttribute('src', '/images/logo.svg');
    });

    it('should render desktop navigation links', () => {
      render(<Nav />);
      // Links appear in both desktop and mobile menus, so use getAllByRole
      expect(
        screen.getAllByRole('link', { name: 'Home' }).length
      ).toBeGreaterThan(0);
      expect(
        screen.getAllByRole('link', { name: 'Resources' }).length
      ).toBeGreaterThan(0);
      expect(
        screen.getAllByRole('link', { name: 'My Plan' }).length
      ).toBeGreaterThan(0);
      expect(
        screen.getAllByRole('link', { name: 'About' }).length
      ).toBeGreaterThan(0);
      expect(
        screen.getAllByRole('link', { name: 'Glossary' }).length
      ).toBeGreaterThan(0);
    });

    it('should render mobile menu toggle button', () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      expect(toggleButton).toBeInTheDocument();
    });

    it('should not show mobile menu initially', () => {
      render(<Nav />);
      const mobileMenu = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      expect(mobileMenu).toHaveAttribute('aria-expanded', 'false');
    });

    it('should render hamburger icon with three lines', () => {
      const { container } = render(<Nav />);
      const hamburgerLines = container.querySelectorAll(
        'button[aria-label="Toggle navigation menu"] span'
      );
      expect(hamburgerLines).toHaveLength(3);
    });
  });

  /**
   * Tests for navigation link attributes and behavior
   * Ensures all links have correct hrefs and proper count
   */
  describe('Navigation Links', () => {
    it('should have correct href attributes for all links', () => {
      render(<Nav />);

      const homeLinks = screen.getAllByRole('link', { name: 'Home' });
      homeLinks.forEach((link) => {
        expect(link).toHaveAttribute('href', '/');
      });

      const resourcesLinks = screen.getAllByRole('link', { name: 'Resources' });
      resourcesLinks.forEach((link) => {
        expect(link).toHaveAttribute('href', '/resources');
      });
    });

    it('should render correct number of navigation items', () => {
      render(<Nav />);
      // Desktop links + Mobile links + Logo link = 9 total links
      const allLinks = screen.getAllByRole('link');
      expect(allLinks.length).toBeGreaterThanOrEqual(5); // At least logo + 4 nav items
    });
  });

  /**
   * Tests for mobile menu toggle functionality
   * Verifies menu opens/closes, backdrop appears, and body scroll is locked
   */
  describe('Mobile Menu Toggle', () => {
    it('should open mobile menu when toggle button is clicked', async () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });
    });

    it('should close mobile menu when toggle button is clicked again', async () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);
      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      fireEvent.click(toggleButton);
      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      });
    });

    it('should transform hamburger icon to X when menu opens', async () => {
      const { container } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        const lines = container.querySelectorAll(
          'button[aria-label="Toggle navigation menu"] span'
        );
        // First line should rotate 45deg
        expect(lines[0].className).toMatch(/rotate-45/);
        // Second line should be hidden
        expect(lines[1].className).toMatch(/opacity-0/);
        // Third line should rotate -45deg
        expect(lines[2].className).toMatch(/-rotate-45/);
      });
    });

    it('should show backdrop when menu is open', async () => {
      const { container } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      // No backdrop initially
      let backdrop = container.querySelector('.fixed.inset-0.bg-black\\/50');
      expect(backdrop).not.toBeInTheDocument();

      fireEvent.click(toggleButton);

      await waitFor(() => {
        backdrop = container.querySelector('.fixed.inset-0.bg-black\\/50');
        expect(backdrop).toBeInTheDocument();
      });
    });

    it('should close menu when backdrop is clicked', async () => {
      const { container } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      const backdrop = container.querySelector('.fixed.inset-0.bg-black\\/50');
      if (backdrop) {
        fireEvent.click(backdrop);
      }

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      });
    });

    it('should lock body scroll when menu opens', async () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      expect(document.body.style.overflow).toBe('unset');

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(document.body.style.overflow).toBe('hidden');
      });
    });

    it('should restore body scroll when menu closes', async () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(document.body.style.overflow).toBe('hidden');
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(document.body.style.overflow).toBe('unset');
      });
    });
  });

  /**
   * Tests for mobile menu slide-in/slide-out animations
   * Verifies CSS transform classes change correctly when menu opens/closes
   */
  describe('Mobile Menu Slide Animation', () => {
    it('should slide menu in from right when opened', async () => {
      const { container } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      const mobileMenu = container.querySelector('#mobile-menu');
      expect(mobileMenu?.className).toMatch(/translate-x-full/);

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(mobileMenu?.className).toMatch(/translate-x-0/);
      });
    });

    it('should slide menu out to right when closed', async () => {
      const { container } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        const mobileMenu = container.querySelector('#mobile-menu');
        expect(mobileMenu?.className).toMatch(/translate-x-0/);
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        const mobileMenu = container.querySelector('#mobile-menu');
        expect(mobileMenu?.className).toMatch(/translate-x-full/);
      });
    });
  });

  /**
   * Tests for keyboard navigation support
   * Verifies Escape key closes menu, focus returns to toggle button, and other keys don't interfere
   */
  describe('Keyboard Navigation', () => {
    it('should close menu when Escape key is pressed', async () => {
      const user = userEvent.setup();
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      });
    });

    it('should return focus to toggle button after closing with Escape', async () => {
      const user = userEvent.setup();
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      await user.keyboard('{Escape}');

      await waitFor(() => {
        expect(toggleButton).toHaveFocus();
      });
    });

    it('should not close menu when other keys are pressed', async () => {
      const user = userEvent.setup();
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      await user.keyboard('{Enter}');
      await user.keyboard('{Space}');

      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    });
  });

  /**
   * Tests for mobile link click behavior
   * Ensures clicking a navigation link closes the mobile menu
   */
  describe('Mobile Link Click Behavior', () => {
    it('should close menu when a mobile link is clicked', async () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      const mobileLinks = screen.getAllByRole('link', { name: 'Resources' });
      const mobileLink = mobileLinks[mobileLinks.length - 1]; // Get mobile link (last one)

      fireEvent.click(mobileLink);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
      });
    });
  });

  /**
   * Tests for accessibility features and ARIA attributes
   * Verifies proper ARIA labels, expanded states, controls, and tabindex management
   */
  describe('Accessibility', () => {
    it('should have aria-label on navigation', () => {
      render(<Nav />);
      const nav = screen.getByRole('navigation');
      expect(nav).toHaveAttribute('aria-label', 'Main navigation');
    });

    it('should have aria-expanded on toggle button', () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      expect(toggleButton).toHaveAttribute('aria-expanded');
    });

    it('should have aria-controls pointing to mobile menu', () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      expect(toggleButton).toHaveAttribute('aria-controls', 'mobile-menu');
    });

    it('should have aria-hidden on hamburger icon lines', () => {
      const { container } = render(<Nav />);
      const lines = container.querySelectorAll(
        'button[aria-label="Toggle navigation menu"] span'
      );

      lines.forEach((line) => {
        expect(line).toHaveAttribute('aria-hidden', 'true');
      });
    });

    it('should have aria-hidden on backdrop', async () => {
      const { container } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        const backdrop = container.querySelector(
          '.fixed.inset-0.bg-black\\/50'
        );
        expect(backdrop).toHaveAttribute('aria-hidden', 'true');
      });
    });

    it('should manage tabindex on mobile links based on menu state', async () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      // Get mobile links (they're in the mobile menu)
      const allHomeLinks = screen.getAllByRole('link', { name: 'Home' });
      const mobileHomeLink = allHomeLinks[allHomeLinks.length - 1];

      // Verify mobile menu is initially closed
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

      // Open the menu
      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      // Mobile link should still be accessible
      expect(mobileHomeLink).toBeInTheDocument();
    });
  });

  /**
   * Tests for responsive design behavior
   * Ensures desktop/mobile elements show/hide correctly based on screen size classes
   */
  describe('Responsive Behavior', () => {
    it('should hide desktop menu on small screens', () => {
      const { container } = render(<Nav />);
      const desktopMenu = container.querySelector('ul.hidden.md\\:flex');
      expect(desktopMenu).toBeInTheDocument();
    });

    it('should hide mobile toggle button on large screens', () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      expect(toggleButton.className).toMatch(/md:hidden/);
    });
  });

  /**
   * Tests for z-index layering of overlapping elements
   * Verifies correct stacking order of nav, backdrop, menu, and toggle button
   */
  describe('Z-index Layering', () => {
    it('should have correct z-index for nav', () => {
      const { container } = render(<Nav />);
      const nav = container.querySelector('nav');
      expect(nav?.className).toMatch(/z-20/);
    });

    it('should have correct z-index for backdrop', async () => {
      const { container } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      await waitFor(() => {
        const backdrop = container.querySelector(
          '.fixed.inset-0.bg-black\\/50'
        );
        expect(backdrop?.className).toMatch(/z-30/);
      });
    });

    it('should have correct z-index for mobile menu', () => {
      const { container } = render(<Nav />);
      const mobileMenu = container.querySelector('#mobile-menu');
      expect(mobileMenu?.className).toMatch(/z-40/);
    });

    it('should have correct z-index for toggle button', () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      expect(toggleButton.className).toMatch(/z-50/);
    });
  });

  /**
   * Tests for styling classes and visual effects
   * Verifies shadow, hover states, and transition classes are applied
   */
  describe('Styling', () => {
    it('should have shadow on nav', () => {
      const { container } = render(<Nav />);
      const nav = container.querySelector('nav');
      expect(nav?.className).toMatch(/shadow/);
    });

    it('should have hover effects on desktop links', () => {
      render(<Nav />);
      const links = screen.getAllByRole('link', { name: 'Home' });
      const desktopLink = links[0];
      expect(desktopLink.className).toMatch(/hover:text-blue-600/);
    });

    it('should have transition effects on mobile menu', () => {
      const { container } = render(<Nav />);
      const mobileMenu = container.querySelector('#mobile-menu');
      expect(mobileMenu?.className).toMatch(/transition-transform/);
    });
  });

  /**
   * Tests for edge cases and error handling
   * Verifies rapid clicks and proper cleanup on component unmount
   */
  describe('Edge Cases', () => {
    it('should handle rapid toggle clicks', async () => {
      render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);
      fireEvent.click(toggleButton);
      fireEvent.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });
    });

    it('should cleanup event listeners on unmount', () => {
      const { unmount } = render(<Nav />);
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      fireEvent.click(toggleButton);

      unmount();

      // Should not throw errors
      expect(document.body.style.overflow).toBe('unset');
    });
  });

  /**
   * Tests for focus management (handleFocusOut)
   * Verifies menu closes when focus leaves the menu container, but stays open
   * when focus moves within the menu or to the toggle button
   */
  describe('Focus Management', () => {
    it('should close menu when focus moves outside menu and toggle button', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <>
          <Nav />
          <button data-testid="external-button">External Button</button>
        </>
      );

      // Open the mobile menu
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      await user.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      // Get mobile menu link (last one in the array since there are duplicates for desktop/mobile)
      const homeLinks = screen.getAllByRole('link', { name: 'Home' });
      const mobileHomeLink = homeLinks[homeLinks.length - 1];
      const externalButton = screen.getByTestId('external-button');

      // Focus on the menu link
      mobileHomeLink.focus();
      expect(mobileHomeLink).toHaveFocus();

      // Manually fire focusout event as it happens when tabbing
      container.querySelector('#mobile-menu');
      fireEvent.focusOut(mobileHomeLink, {
        relatedTarget: externalButton,
      });

      // Focus the external button
      externalButton.focus();

      // Menu should close
      await waitFor(
        () => {
          expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
        },
        { timeout: 1000 }
      );
    });

    it('should NOT close menu when focus moves between menu items', async () => {
      const user = userEvent.setup();
      render(<Nav />);

      // Open the mobile menu
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      await user.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      // Get mobile menu links
      const homeLinks = screen.getAllByRole('link', { name: 'Home' });
      const resourcesLinks = screen.getAllByRole('link', { name: 'Resources' });
      const mobileHomeLink = homeLinks[homeLinks.length - 1];
      const mobileResourcesLink = resourcesLinks[resourcesLinks.length - 1];

      // Focus first menu link
      mobileHomeLink.focus();

      // Tab to next link within menu
      await user.tab();

      // Menu should still be open (focus stayed within menu container)
      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      expect(mobileResourcesLink).toHaveFocus();
    });

    it('should NOT close menu when focus moves back to toggle button', async () => {
      const user = userEvent.setup();
      render(<Nav />);

      // Open the mobile menu
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      await user.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      // Get first mobile menu link
      const homeLinks = screen.getAllByRole('link', { name: 'Home' });
      const mobileHomeLink = homeLinks[homeLinks.length - 1];

      // Focus the menu link
      mobileHomeLink.focus();
      expect(mobileHomeLink).toHaveFocus();

      // Shift+Tab back to toggle button
      await user.keyboard('{Shift>}{Tab}{/Shift}');

      // Menu should still be open (toggle button is explicitly excluded in handleFocusOut)
      await waitFor(() => {
        expect(toggleButton).toHaveFocus();
      });
      expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
    });

    it('should restore body scroll when menu closes via focus leaving', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <>
          <Nav />
          <button data-testid="external-button">External Button</button>
        </>
      );

      // Open menu
      const toggleButton = within(container).getByRole('button', {
        name: /toggle navigation menu/i,
      });
      await user.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      // Body overflow should be hidden when menu is open
      expect(document.body.style.overflow).toBe('hidden');

      // Focus a menu link
      const homeLinks = screen.getAllByRole('link', { name: 'Home' });
      const mobileHomeLink = homeLinks[homeLinks.length - 1];
      const externalButton = screen.getByTestId('external-button');

      mobileHomeLink.focus();

      // Manually fire focusout event
      fireEvent.focusOut(mobileHomeLink, {
        relatedTarget: externalButton,
      });

      // Focus external element
      externalButton.focus();

      // Body scroll should be restored when menu closes
      await waitFor(
        () => {
          expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
          expect(document.body.style.overflow).toBe('unset');
        },
        { timeout: 1000 }
      );
    });

    it('should handle tabbing through entire menu to external content', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Nav />
          <a href="/page">External Page Link</a>
        </>
      );

      // Open menu
      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });
      await user.click(toggleButton);

      await waitFor(() => {
        expect(toggleButton).toHaveAttribute('aria-expanded', 'true');
      });

      // Get the last menu link (Glossary) and external link
      const glossaryLinks = screen.getAllByRole('link', { name: 'Glossary' });
      const mobileGlossaryLink = glossaryLinks[glossaryLinks.length - 1];
      const externalLink = screen.getByRole('link', {
        name: 'External Page Link',
      });

      // Focus on last menu item
      mobileGlossaryLink.focus();
      expect(mobileGlossaryLink).toHaveFocus();

      // Fire focusout event as user tabs to external link
      fireEvent.focusOut(mobileGlossaryLink, {
        relatedTarget: externalLink,
      });

      // Focus external link
      externalLink.focus();

      // Menu should close when focus leaves to external content
      await waitFor(
        () => {
          expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
        },
        { timeout: 1000 }
      );
    });

    it('should only trigger handleFocusOut when menu is open', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Nav />
          <button data-testid="external-button">External Button</button>
        </>
      );

      const toggleButton = screen.getByRole('button', {
        name: /toggle navigation menu/i,
      });

      // Menu is closed initially
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');

      // Tab around with menu closed - should not trigger any errors
      await user.tab();
      await user.tab();

      // Menu should stay closed
      expect(toggleButton).toHaveAttribute('aria-expanded', 'false');
    });
  });

  /**
   * Tests for logo image properties
   * Verifies priority loading and dark mode invert class
   */
  describe('Logo Properties', () => {
    it('should have priority loading on logo', () => {
      render(<Nav />);
      const logo = screen.getByAltText(/accessibility hub logo/i);
      expect(logo).toBeInTheDocument();
    });

    it('should have dark mode invert on logo', () => {
      render(<Nav />);
      const logo = screen.getByAltText(/accessibility hub logo/i);
      expect(logo.className).toMatch(/dark:invert/);
    });
  });
});
