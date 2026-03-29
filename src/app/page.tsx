import Image from 'next/image';
import RichContentViewer from './components/richContent/RichContent';
import { getHomePage } from '@/lib/home/getHomePage';
import Header from './components/header/Header';
import Link from 'next/link';
import Footer from './components/footer/Footer';

export async function generateMetadata() {
  const homePage = await getHomePage();
  return {
    title: homePage.metaTitle,
    description: homePage.metaDescription,
  };
}

export default async function Home() {
  const homePage = await getHomePage();
  return (
    <>
      <Header title={homePage?.title} subtitle={homePage?.subtitle} />
      <div className="mx-auto flex flex-col gap-12 px-6 py-16 md:flex-row md:items-center md:gap-20 lg:px-12 xl:px-20">
        {/* LEFT SIDE — Rich Content */}
        <section className="ricos-home text-body-text flex basis-[60%] flex-col justify-center">
          <RichContentViewer content={homePage.mainRichContent} />
          <div className="mt-8">
            <Link
              href="/my-plan"
              className="inline-block rounded-full bg-[#70CBF2] px-5 py-3 text-base font-bold text-black md:px-7 md:py-3.5 md:text-lg lg:px-8 lg:py-4 lg:text-sm xl:px-12 xl:py-5 xl:text-xl 2xl:px-14 2xl:py-8 2xl:text-3xl"
            >
              EXPLORE THE TOOL
            </Link>
          </div>
        </section>

        {/* RIGHT SIDE — Image */}
        <div className="mt-[0%] flex basis-[40%] -translate-y-4">
          <Image
            src={homePage.imageUrl}
            alt={homePage.imageAltText || ''}
            width={900}
            height={900}
            priority
            className="h-auto w-full max-w-[900px] rounded-lg object-cover md:max-w-[1000px] lg:max-w-[1100px] xl:max-w-[1200px] 2xl:max-w-[1400px] dark:invert"
          />
        </div>
      </div>
      <Footer />
    </>
  );
}
