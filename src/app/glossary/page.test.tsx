import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen } from '@testing-library/react';
import Glossary, { generateMetadata } from './page';
import { RichContent } from '@wix/ricos';
import { WixGlossaryItem } from '@/types/wix';

// Mocks
vi.mock('@/lib/wix-data/wix-data', () => ({
  getWixGlossary: vi.fn().mockResolvedValue([
    {
      _id: '1',
      name: 'Accessibility',
      definition: 'The quality of being easily understood or appreciated.',
      _createdDate: new Date(),
      _updatedDate: new Date(),
    },
    {
      _id: '2',
      name: 'WCAG',
      definition: 'Web Content Accessibility Guidelines.',
      _createdDate: new Date(),
      _updatedDate: new Date(),
    },
  ]),
}));

vi.mock('./lib/getGlossaryPage', () => ({
  getGlossaryPage: vi.fn().mockResolvedValue({
    title: 'Glossary Title',
    subtitle: 'Glossary Subtitle',
    metaTitle: 'Meta Title',
    metaDescription: 'Meta Description',
    imageUrl: 'image-url',
    imageAltText: 'alt text',
    mainRichContent: {} as RichContent,
  }),
}));

vi.mock('../components/header/Header', () => ({
  default: ({ title, subtitle }: { title: string; subtitle: string }) => (
    <div data-testid="mock-header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  ),
}));

// Mock the Footer component to avoid rendering real footer implementation
vi.mock('../components/footer/Footer', () => ({
  default: () => <footer data-testid="mock-footer">Footer Mock</footer>,
}));

vi.mock('./components/card/GlossaryCard', () => ({
  default: ({ glossaryItem }: { glossaryItem: WixGlossaryItem }) => (
    <div data-testid={`glossary-card-${glossaryItem._id}`}>
      {glossaryItem.name}
    </div>
  ),
}));

describe('Glossary Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders the header with correct data', async () => {
    const page = await Glossary();
    render(page);

    expect(screen.getByTestId('mock-header')).toBeInTheDocument();
    expect(screen.getByText('Glossary Title')).toBeInTheDocument();
    expect(screen.getByText('Glossary Subtitle')).toBeInTheDocument();
  });

  it('renders the correct number of glossary cards', async () => {
    const page = await Glossary();
    render(page);

    expect(screen.getByTestId('glossary-card-1')).toBeInTheDocument();
    expect(screen.getByTestId('glossary-card-2')).toBeInTheDocument();
    expect(screen.getByText('Accessibility')).toBeInTheDocument();
    expect(screen.getByText('WCAG')).toBeInTheDocument();
  });

  it('generates correct metadata', async () => {
    const metadata = await generateMetadata();
    expect(metadata).toEqual({
      title: 'Meta Title',
      description: 'Meta Description',
    });
  });
});
