import { describe, it, expect } from 'vitest';
import { routes, getNavRoutes, getRouteByPath, getValidPaths } from './routes';

describe('Route function tests', () => {
  it('should return all routes', () => {
    expect(routes).toBeDefined();
    expect(Array.isArray(routes)).toBe(true);
    expect(routes.length).toBeGreaterThan(0);
  });

  it('should have correct route structure', () => {
    const route = routes[0];
    expect(route).toHaveProperty('path');
    expect(route).toHaveProperty('name');
    expect(typeof route.path).toBe('string');
    expect(typeof route.name).toBe('string');
  });

  it('should return a list of nav routes from the getNavRoutes function', () => {
    expect(getNavRoutes).toBeDefined();

    const navRoutes = getNavRoutes();
    expect(Array.isArray(navRoutes)).toBe(true);

    const route = navRoutes[0];
    expect(route).toHaveProperty('path');
    expect(route).toHaveProperty('name');
    expect(typeof route.path).toBe('string');
    expect(typeof route.name).toBe('string');

    const nonNavRoutes = navRoutes.find((e) => !e.showInNav);
    expect(nonNavRoutes).toBeUndefined();
  });

  it('returns a list of all valid routes from the routes variable', () => {
    expect(getValidPaths).toBeDefined();

    const validPaths = getValidPaths();
    expect(Array.isArray(validPaths)).toBe(true);
    expect(validPaths.length).toBeGreaterThan(0);

    const path = validPaths[0];
    expect(typeof path).toBe('string');
  });

  it('returns a route when a valid route path is passed', () => {
    expect(getRouteByPath).toBeDefined();

    const validRoute = getRouteByPath('/');
    expect(validRoute).not.toBeUndefined();
    expect(validRoute).toHaveProperty('path');
    expect(validRoute).toHaveProperty('name');
    expect(typeof validRoute!.path).toBe('string');
    expect(typeof validRoute!.name).toBe('string');

    const invalidRoute = getRouteByPath('/invalid');
    expect(invalidRoute).toBeUndefined();
  });
});
