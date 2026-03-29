import { getFooterContent } from './lib/getFooter';
import RichContentViewer from '../richContent/RichContent';
import Link from 'next/link';
/**
 * @type JSX Element
 *
 * Footer component
 * @exports {
 *  Footer
 * }
 */

export default async function Footer() {
  const footerContent = await getFooterContent();

  return (
    <footer className="ricos-support justify-center px-6 md:px-20">
      <div className="py-6">
        <RichContentViewer content={footerContent.mainRichContent} />
      </div>
      <div className="flex flex-col items-center justify-center gap-1 py-5 md:flex-row md:justify-center md:gap-3">
        <Link
              href="https://give-can.keela.co/accessibility-project"
              className="inline-block rounded-full border-2 border-[#70CBF2] px-5 py-3 text-base font-bold text-black md:px-7 md:py-3.5 md:text-sm lg:px-8 lg:py-4 lg:text-md xl:px-12 xl:py-5 xl:text-md 2xl:px-14 2xl:py-8 2xl:text-xl"
            >
              DONATE HERE
            </Link>
        <p className="copyright mx-0 md:text-left">Copyright ©2026</p>
        <a
          href="https://www.easternfronttheatre.com/"
          className="transition-colors hover:text-blue-600 hover:underline"
        >
          Eastern Front Theatre
        </a>
      </div>
    </footer>
  );
}
