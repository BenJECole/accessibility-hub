import wixClient from '@/lib/wix-client/wix-client';
import { media } from '@wix/sdk';
import { RichContent } from '@wix/ricos';

//** Collection ID on Wix */
const aboutPageCollection = 'aboutPage';

/**
 * Interface representing the structure of the About Page data retrieved from Wix.
 * @interface wixAboutPageData
 */
export interface wixAboutPageData {
  /** The unique identifier of the about page item. */
  _id?: string;
  /** The creation date of the about page item. */
  _createdDate?: Date;
  /** The last updated date of the about page item. */
  _updatedDate?: Date;
  /** The title of the about page. */
  title?: string;
  /** The subtitle of the about page. */
  subtitle?: string;
  /** The title in the html head */
  metaTitle?: string;
  /** The description in the html head */
  metaDescription?: string;
  /** The URL of the banner image for the about page, or empty string if not available. */
  imageUrl: string;
  /** The alt text for the banner image. */
  imageAltText: string;
  /** The main rich content block for the about page. */
  mainRichContent: RichContent;
  /** Additional report data for the about page. */
  report?: string;
  /** Support rich content block for the about page. */
  supportRichContent: RichContent;
}

/**
 * Fetches the about page data from the Wix collection.
 * @async
 * @returns {Promise<wixAboutPageData>} A promise that resolves to the about page data.
 * @throws {Error} If no about page is found or if there's an error during data retrieval.
 */
export async function getAboutPage(): Promise<wixAboutPageData> {
  try {
    const result = await wixClient.items.query(aboutPageCollection).find();

    if (!result || result.length === 0) {
      throw new Error('No about page found');
    }

    const aboutPageItem = result.items[0];

    return {
      _id: aboutPageItem._id,
      _createdDate: aboutPageItem._createdDate,
      _updatedDate: aboutPageItem._updatedDate,
      title: aboutPageItem.title,
      subtitle: aboutPageItem.subtitle,
      metaTitle: aboutPageItem.metaTitle,
      metaDescription: aboutPageItem.metaDescription,
      imageUrl: aboutPageItem.bannerImage
        ? media.getImageUrl(aboutPageItem.bannerImage).url
        : '',
      imageAltText: aboutPageItem.bannerImageAltText ?? '',
      mainRichContent: aboutPageItem.mainRichContent,
      report: aboutPageItem.report,
      supportRichContent: aboutPageItem.supportRichContent,
    };
  } catch (err) {
    throw new Error(`Error getting about page data. ${err}`);
  }
}
