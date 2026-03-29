import { WixResource } from '@/types/wix';
import ResourceCard from './components/card/ResourceCard';
import { getWixResources } from '@/lib/wix-data/wix-data';
import { getResourcesPage } from './lib/getResourcesPage';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';

export async function generateMetadata() {
  const resourcesPage = await getResourcesPage();
  return {
    title: resourcesPage.metaTitle,
    description: resourcesPage.metaDescription,
  };
}

export default async function Resources() {
  const resourcesCardData: WixResource[] = await getWixResources();
  const resourcesPageData = await getResourcesPage();

  return (
    <>
      <Header
        title={resourcesPageData?.title}
        subtitle={resourcesPageData?.subtitle}
      />
      <div className="mx-12 my-8 flex flex-1 flex-col justify-start bg-zinc-50 font-sans dark:bg-black">
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {resourcesCardData.map((e) => (
            <ResourceCard key={e._id} resource={e} />
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
