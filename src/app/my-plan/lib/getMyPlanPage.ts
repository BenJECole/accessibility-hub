import wixClient from '@/lib/wix-client/wix-client';
import { media } from '@wix/sdk';
import { RichContent } from '@wix/ricos';

//** Collection ID on Wix */
const myPlanPageCollection = 'myPlanPage';

/**
 * Interface representing the structure of the Page data retrieved from Wix.
 * @interface wixMyPlanPageData
 */
export interface wixMyPlanPageData {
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
 * @returns {Promise<wixMyPlanPageData>} A promise that resolves to the page data.
 * @throws {Error} If no page is found or if there's an error during data retrieval.
 */
export async function getMyPlanPage(): Promise<wixMyPlanPageData> {
  try {
    const result = await wixClient.items.query(myPlanPageCollection).find();

    if (!result || result.length === 0) {
      throw new Error('No my plan page found');
    }

    const myPlanPageItem = result.items[0];

    return {
      _id: myPlanPageItem._id,
      _createdDate: myPlanPageItem._createdDate,
      _updatedDate: myPlanPageItem._updatedDate,
      title: myPlanPageItem.title,
      subtitle: myPlanPageItem.subtitle,
      metaTitle: myPlanPageItem.metaTitle,
      metaDescription: myPlanPageItem.metaDescription,
      imageUrl: myPlanPageItem.bannerImage
        ? media.getImageUrl(myPlanPageItem.bannerImage).url
        : '',
      imageAltText: myPlanPageItem.bannerImageAltText ?? '',
      mainRichContent: myPlanPageItem.mainRichContent,
    };
  } catch (err) {
    throw new Error(`Error getting my plan page data. ${err}`);
  }
}
