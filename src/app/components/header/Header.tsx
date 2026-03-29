import Image from 'next/image';

import { getHeaderContent } from './lib/getHeaderContent';

/**
 * Props for the Header component.
 * @interface HeaderProps
 */
interface HeaderProps {
  title: string | undefined;
  subtitle: string | undefined;
}

/**
 * Header component
 * Static header displayed on every page with dynamic title and subtitle based on route
 * @exports {
 *  Header
 * }
 */
export default async function Header({ title, subtitle }: HeaderProps) {
  const headerContent = await getHeaderContent();

  return (
    <div className="relative w-full overflow-hidden">
      <div className="relative h-56 w-full sm:h-64 md:h-80 lg:h-85">
        <Image
          src={headerContent?.imageUrl}
          alt={headerContent?.imageAltText}
          fill
          priority
          className="h-full w-full object-cover object-bottom"
          sizes="100vw"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 py-8 sm:py-10 md:py-12 lg:py-16">
          <div className="space-y-2 text-center sm:space-y-3 md:space-y-4">
            <h1 className="text-3xl font-bold text-slate-800 md:text-4xl lg:text-5xl">
              {title ?? ''}
            </h1>
            <p className="mx-auto max-w-2xl text-xs text-slate-800 sm:text-sm md:text-lg lg:text-xl">
              {subtitle ?? ''}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
