import wixClient from '@/lib/wix-client/wix-client';
import { RichContent } from '@wix/ricos';

//** Collection ID on Wix */
const footerCollection = 'footerContent';

/**
 * Interface representing the structure of the Page data retrieved from Wix.
 * @interface wixFooterContentData
 */
export interface wixFooterContentData {
  /** The unique identifier of the page item. */
  _id?: string;
  /** The creation date of the page item. */
  _createdDate?: Date;
  /** The last updated date of the page item. */
  _updatedDate?: Date;
  /** The main rich content block for the page. */
  mainRichContent: RichContent;
}

/**
 * Fetches the page data from the Wix collection.
 * @async
 * @returns {Promise<wixFooterContentData>} A promise that resolves to the page data.
 * @throws {Error} If no page is found or if there's an error during data retrieval.
 */
export async function getFooterContent(): Promise<wixFooterContentData> {
  try {
    const result = await wixClient.items.query(footerCollection).find();

    if (!result || result.length === 0) {
      throw new Error('No footer content found');
    }

    const footerContentItem = result.items[0];

    return {
      _id: footerContentItem._id,
      _createdDate: footerContentItem._createdDate,
      _updatedDate: footerContentItem._updatedDate,
      mainRichContent: footerContentItem.mainRichContent,
    };
  } catch (err) {
    throw new Error(`Error getting footer content. ${err}`);
  }
}
