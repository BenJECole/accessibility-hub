import Image from 'next/image';
import { getAboutPage } from './lib/getAboutPage';
import RichContentViewer from '../components/richContent/RichContent';
import Header from '../components/header/Header';
import FeedbackForm from './components/FeedbackForm';
import Footer from '../components/footer/Footer';

export async function generateMetadata() {
  const aboutPage = await getAboutPage();
  return {
    title: aboutPage.metaTitle,
    description: aboutPage.metaDescription,
  };
}

export default async function About() {
  const aboutPage = await getAboutPage();
  return (
    <>
      <Header title={aboutPage?.title} subtitle={aboutPage?.subtitle} />

      {/* Illustration */}
      {aboutPage?.imageUrl && (
        <div className="mx-auto flex justify-center py-8">
          <Image
            src={aboutPage.imageUrl}
            alt={aboutPage.imageAltText || ''}
            width={1200}
            height={1200}
            priority
            className="h-auto w-full max-w-[800px] rounded-lg object-cover md:max-w-[1000px] lg:max-w-[1500px] xl:max-w-[2500px] 2xl:max-w-[5000px] dark:invert"
            sizes="100vw"
          />
        </div>
      )}

      {/* Main Rich Content */}
      <section className="ricos-main prose prose-lg mx-auto mb-10 justify-center px-14 py-4">
        {aboutPage.mainRichContent && (
          <RichContentViewer content={aboutPage.mainRichContent} />
        )}
      </section>

      {/* Support Rich Content */}
      {aboutPage.supportRichContent && (
        <div className="ricos-support prose prose-lg max-w-none px-10 py-10">
          <RichContentViewer content={aboutPage.supportRichContent} />
        </div>
      )}
      <div className="flex flex-col bg-[#083a4d] md:flex-row">
        <div className="w-full scale-75 md:w-[40%] lg:w-[45%]">
          <FeedbackForm />
        </div>
        <div className="w-full md:w-[60%] lg:w-[55%]">
          <Footer />
        </div>
      </div>
    </>
  );
}
