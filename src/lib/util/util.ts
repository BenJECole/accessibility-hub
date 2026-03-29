// Optional: Add a simple in-memory cache to avoid refetching the same URLs
const titleCache = new Map<string, string>();

export async function getTitleFromUrl(url: string): Promise<string> {
  // Validate URL
  if (!url || typeof url !== 'string') {
    return 'Invalid URL';
  }

  // Trim whitespace
  const cleanUrl = url.trim();

  if (!cleanUrl) {
    return 'Invalid URL';
  }

  // Check cache first
  if (titleCache.has(cleanUrl)) {
    return titleCache.get(cleanUrl)!;
  }

  try {
    const response = await fetch(cleanUrl, {
      signal: AbortSignal.timeout(5000), // 5 second timeout
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; TitleFetcher/1.0)',
      },
    });

    if (!response.ok) {
      console.warn(`Failed to fetch ${cleanUrl}: ${response.status}`);
      const fallbackTitle = `Link (${response.status})`;
      titleCache.set(cleanUrl, fallbackTitle);
      return fallbackTitle;
    }

    const html = await response.text();
    const match = html.match(/<title>([^<]*)<\/title>/i);

    if (match && typeof match[1] === 'string') {
      const title = match[1].trim();
      titleCache.set(cleanUrl, title);
      return title;
    } else {
      const fallbackTitle = cleanUrl;
      titleCache.set(cleanUrl, fallbackTitle);
      return fallbackTitle;
    }
  } catch (error) {
    console.error('Error fetching page title:', error);
    const fallbackTitle = cleanUrl;
    titleCache.set(cleanUrl, fallbackTitle);
    return fallbackTitle;
  }
}

export function clearTitleCache() {
  titleCache.clear();
}
