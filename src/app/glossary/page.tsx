import { WixGlossaryItem } from '@/types/wix';
import GlossaryCard from './components/card/GlossaryCard';
import { getWixGlossary } from '@/lib/wix-data/wix-data';
import { getGlossaryPage } from './lib/getGlossaryPage';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';

export async function generateMetadata() {
  const glossaryPageData = await getGlossaryPage();
  return {
    title: glossaryPageData.metaTitle,
    description: glossaryPageData.metaDescription,
  };
}

export default async function Glossary() {
  const glossary: WixGlossaryItem[] = await getWixGlossary();
  const glossaryPageData = await getGlossaryPage();

  return (
    <div>
      <Header
        title={glossaryPageData.title}
        subtitle={glossaryPageData.subtitle}
      />
      <div className="mx-12 mt-18 lg:mx-auto lg:w-[75%] 2xl:w-[60%]">
        {glossary.map((e) => (
          <GlossaryCard key={e._id} glossaryItem={e} />
        ))}
      </div>
      <Footer />
    </div>
  );
}
