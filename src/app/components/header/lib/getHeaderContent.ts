import wixClient from '@/lib/wix-client/wix-client';
import { media } from '@wix/sdk';

const headerContentCollection = 'HeaderContent';

export interface wixHeaderContentData {
  _id?: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  imageUrl: string;
  imageAltText: string;
}

export async function getHeaderContent(): Promise<wixHeaderContentData> {
  try {
    const result = await wixClient.items.query(headerContentCollection).find();

    // Check if result or its items array is empty
    if (!result || result.items.length === 0) {
      throw new Error('No header content found');
    }

    const headerContentItem = result.items[0];

    return {
      _id: headerContentItem._id,
      _createdDate: headerContentItem._createdDate,
      _updatedDate: headerContentItem._updatedDate,
      imageUrl: headerContentItem.headerImage
        ? media.getImageUrl(headerContentItem.headerImage).url
        : '',
      imageAltText: headerContentItem.headerImageAltText ?? '',
    };
  } catch (err) {
    console.error('Error in getHeaderContent:', err); // Log the original error for debugging
    throw new Error(
      `Error getting header content data. ${err instanceof Error ? err.message : String(err)}`
    );
  }
}
