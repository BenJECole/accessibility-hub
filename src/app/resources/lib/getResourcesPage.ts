import wixClient from '@/lib/wix-client/wix-client';
import { media } from '@wix/sdk';
import { RichContent } from '@wix/ricos';

//** Collection ID on Wix */
const resourcesPageCollection = 'resourcesPage';

/**
 * Interface representing the structure of the Page data retrieved from Wix.
 * @interface wixResourcesPageData
 */
export interface wixResourcesPageData {
  /** The unique identifier of the page item. */
  _id?: string;
  /** The creation date of the page item. */
  _createdDate?: Date;
  /** The last updated date of the page item. */
  _updatedDate?: Date;
  /** The title of the page. */
  title?: string;
  /** The subtitle of the page. */
  subtitle?: string;
  /** The title in the html head */
  metaTitle?: string;
  /** The description in the html head */
  metaDescription?: string;
  /** The URL of the banner image for the page, or empty string if not available. */
  imageUrl: string;
  /** The alt text for the banner image. */
  imageAltText: string;
  /** The main rich content block for the page. */
  mainRichContent: RichContent;
}

/**
 * Fetches the page data from the Wix collection.
 * @async
 * @returns {Promise<wixResourcesPageData>} A promise that resolves to the page data.
 * @throws {Error} If no page is found or if there's an error during data retrieval.
 */
export async function getResourcesPage(): Promise<wixResourcesPageData> {
  try {
    const result = await wixClient.items.query(resourcesPageCollection).find();

    if (!result || result.length === 0) {
      throw new Error('No resources page found');
    }

    const resourcesPageItem = result.items[0];

    return {
      _id: resourcesPageItem._id,
      _createdDate: resourcesPageItem._createdDate,
      _updatedDate: resourcesPageItem._updatedDate,
      title: resourcesPageItem.title,
      subtitle: resourcesPageItem.subtitle,
      metaTitle: resourcesPageItem.metaTitle,
      metaDescription: resourcesPageItem.metaDescription,
      imageUrl: resourcesPageItem.bannerImage
        ? media.getImageUrl(resourcesPageItem.bannerImage).url
        : '',
      imageAltText: resourcesPageItem.bannerImageAltText ?? '',
      mainRichContent: resourcesPageItem.mainRichContent,
    };
  } catch (err) {
    throw new Error(`Error getting resources page data. ${err}`);
  }
}
