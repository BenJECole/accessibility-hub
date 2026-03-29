// src/lib/routes.ts

/**
 * Route definition for the application
 */
export interface Route {
  /** Route path */
  path: string;
  /** Display name for navigation */
  name: string;
  /** Whether to show in navigation menu */
  showInNav?: boolean;
  /** Optional title for the route */
  title?: string;
  /** Optional subtitle for the route */
  subtitle?: string;
}

/**
 * All valid application routes
 * Used for navigation and proxy/middleware validation
 */
export const routes: Route[] = [
  {
    path: '/',
    name: 'Home',
    showInNav: true,
    title: 'The Accessibility Hub',
    subtitle:
      'A Resource for Integrating Accessibility into All Levels of the Creative Process',
  },
  {
    path: '/search',
    name: 'Search',
    showInNav: false, // Hidden from nav
    title: 'Find resources and tools that work for you',
  },
  {
    path: '/resources',
    name: 'Resources',
    showInNav: true,
    title: 'Resources',
  },
  {
    path: '/my-plan',
    name: 'My Plan',
    showInNav: true,
    title: 'My Plan',
    subtitle:
      'This resource is meant to be a starting point for integrating access measures. Working with a consultant with lived experience is always ideal and recommended.',
  },
  {
    path: '/about',
    name: 'About',
    showInNav: true,
    title: 'About',
  },
  {
    path: '/glossary',
    name: 'Glossary',
    showInNav: true,
    title: 'Glossary',
  },
  {
    path: '/wix-example',
    name: 'Wix Example',
    showInNav: false, // Hidden from nav, but valid route
  },
];

/**
 * Get all valid route paths for middleware/proxy validation
 *
 * @returns Array of valid route paths
 */
export const getValidPaths = (): string[] => {
  return routes.map((route) => route.path);
};

/**
 * Get routes that should be displayed in navigation
 *
 * @returns Array of routes to show in nav
 */
export const getNavRoutes = (): Route[] => {
  return routes.filter((route) => route.showInNav !== false);
};

/**
 * Find a route by its path
 *
 * @param path - The route path to find
 * @returns The route object or undefined
 */
export const getRouteByPath = (path: string): Route | undefined => {
  return routes.find((route) => route.path === path);
};
