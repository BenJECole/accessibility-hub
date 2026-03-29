import wixClient from '@/lib/wix-client/wix-client';
import { media } from '@wix/sdk';
import { RichContent } from '@wix/ricos';

//** Collection ID on Wix */
const homePageCollection = 'homePage';

/**
 * Interface representing the structure of the Page data retrieved from Wix.
 * @interface wixHomePageData
 */
export interface wixHomePageData {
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
  /** The explore tools button for the page. */
  exploreToolsButton: RichContent;
}

/**
 * Fetches the page data from the Wix collection.
 * @async
 * @returns {Promise<wixHomePageData>} A promise that resolves to the page data.
 * @throws {Error} If no page is found or if there's an error during data retrieval.
 */
export async function getHomePage(): Promise<wixHomePageData> {
  try {
    const result = await wixClient.items.query(homePageCollection).find();

    if (!result || result.length === 0) {
      throw new Error('No home page found');
    }

    const homePageItem = result.items[0];

    return {
      _id: homePageItem._id,
      _createdDate: homePageItem._createdDate,
      _updatedDate: homePageItem._updatedDate,
      title: homePageItem.title,
      subtitle: homePageItem.subtitle,
      metaTitle: homePageItem.metaTitle,
      metaDescription: homePageItem.metaDescription,
      imageUrl: homePageItem.bannerImage
        ? media.getImageUrl(homePageItem.bannerImage).url
        : '',
      imageAltText: homePageItem.bannerImageAltText ?? '',
      mainRichContent: homePageItem.mainRichContent,
      exploreToolsButton: homePageItem.exploreToolsButton,
    };
  } catch (err) {
    throw new Error(`Error getting home page data. ${err}`);
  }
}
