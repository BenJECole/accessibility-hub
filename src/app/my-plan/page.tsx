import { WixMyPlanItem } from '@/types/wix';
import { getWixPlans } from '@/lib/wix-data/wix-data';
import MyPlanContent from './components/content/MyPlanContent';
import MyPlanSteps from './components/steps/MyPlanSteps';
import Image from 'next/image';
import { Suspense } from 'react';
import { getMyPlanPage } from './lib/getMyPlanPage';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';

/**
 * Metadata for the My Plan page
 * Defines the page title and description for SEO
 */
export async function generateMetadata() {
  const myPlanPage = await getMyPlanPage();
  return {
    title: myPlanPage.metaTitle,
    description: myPlanPage.metaDescription,
  };
}

/**
 * My Plan Page Component
 *
 * Main page component that displays accessibility planning tools and resources.
 * Fetches plan data from Wix CMS and renders the plan selection interface.
 *
 * @returns {Promise<JSX.Element>} The rendered My Plan page
 */
export default async function MyPlanPage() {
  const plansData: WixMyPlanItem[] = await getWixPlans();
  const myPlanPage = await getMyPlanPage();

  return (
    <>
      <Header title={myPlanPage?.title} subtitle={myPlanPage?.subtitle} />
      <div className="mx-12 my-8 flex flex-1 flex-col justify-start bg-zinc-50 font-sans dark:bg-black">
        {/* Heading and image */}
        <Image
          className="w-full dark:invert"
          src={myPlanPage.imageUrl}
          alt={myPlanPage.imageAltText || ''}
          width={100}
          height={20}
          priority
        />
        <h1 className="mx-auto mt-16 text-3xl text-gray-900 dark:text-gray-300">
          Find resources and tools that work for you
        </h1>
        <MyPlanSteps />
        <Suspense
          fallback={
            <h2 className="mx-auto py-10 text-center text-xl">
              Loading Plans...
            </h2>
          }
        >
          <MyPlanContent plans={plansData} />
        </Suspense>
      </div>
      <Footer />
    </>
  );
}
