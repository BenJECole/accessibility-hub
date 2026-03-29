import wixClient from '@/lib/wix-client/wix-client';
import { media } from '@wix/sdk';
import { RichContent } from '@wix/ricos';

//** Collection ID on Wix */
const glossaryPageCollection = 'glossaryPage';

/**
 * Interface representing the structure of the Glossary Page data retrieved from Wix.
 * @interface wixGlossaryPageData
 */
export interface wixGlossaryPageData {
  /** The unique identifier of the glossary page item. */
  _id?: string;
  /** The creation date of the glossary page item. */
  _createdDate?: Date;
  /** The last updated date of the glossary page item. */
  _updatedDate?: Date;
  /** The title of the glossary page. */
  title?: string;
  /** The subtitle of the glossary page. */
  subtitle?: string;
  /** The title in the html head */
  metaTitle?: string;
  /** The description in the html head */
  metaDescription?: string;
  /** The URL of the banner image for the glossary page, or empty string if not available. */
  imageUrl: string;
  /** The alt text for the banner image. */
  imageAltText: string;
  /** The main rich content block for the glossary page. */
  mainRichContent: RichContent;
}

/**
 * Fetches the about page data from the Wix collection.
 * @async
 * @returns {Promise<wixGlossaryPageData>} A promise that resolves to the about page data.
 * @throws {Error} If no about page is found or if there's an error during data retrieval.
 */
export async function getGlossaryPage(): Promise<wixGlossaryPageData> {
  try {
    const result = await wixClient.items.query(glossaryPageCollection).find();

    if (!result || result.length === 0) {
      throw new Error('No glossary page found');
    }

    const glossaryPageItem = result.items[0];

    return {
      _id: glossaryPageItem._id,
      _createdDate: glossaryPageItem._createdDate,
      _updatedDate: glossaryPageItem._updatedDate,
      title: glossaryPageItem.title,
      subtitle: glossaryPageItem.subtitle,
      metaTitle: glossaryPageItem.metaTitle,
      metaDescription: glossaryPageItem.metaDescription,
      imageUrl: glossaryPageItem.bannerImage
        ? media.getImageUrl(glossaryPageItem.bannerImage).url
        : '',
      imageAltText: glossaryPageItem.bannerImageAltText ?? '',
      mainRichContent: glossaryPageItem.mainRichContent,
    };
  } catch (err) {
    throw new Error(`Error getting glossary page data. ${err}`);
  }
}
