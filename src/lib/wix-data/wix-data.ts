import { WixDataItem } from '@wix/data/services';
import wixClient from '../wix-client/wix-client';
import {
  WixResource,
  ResourceLink,
  WixGlossaryItem,
  WixMyPlanItem,
  CostTag,
} from '@/types/wix';

export const getWixResources = async (): Promise<WixResource[]> => {
  const result = await wixClient.items.query('Import3').include('links').find();

  return result.items.map((item): WixResource => {
    return {
      _id: item._id,
      _createdDate: item._createdDate,
      _updatedDate: item._updatedDate,
      title: (item.term as string) || '',
      description: (item.whyIsItValuable as string) || '',
      links: item.links.map(
        (link: WixDataItem): ResourceLink => ({
          _id: link._id,
          title: link.linkName,
          url: link.url,
        })
      ),
      source: item.nameOfSource as string | undefined,
    };
  });
};

export const getWixGlossary = async (): Promise<WixGlossaryItem[]> => {
  const result = await wixClient.items.query('Import2').find();
  return result.items.map((item) => ({
    _id: item._id,
    _createdDate: item._createdDate,
    _updatedDate: item._updatedDate,
    name: (item.name as string) || '',
    definition: (item.definition as string) || '',
    other: item.other as string | undefined,
  }));
};

const costTags = [
  'Free',
  'Nominal cost',
  'Small cost',
  'Medium cost',
  'Significant Investment',
];

export const getWixPlans = async (): Promise<WixMyPlanItem[]> => {
  const result = await wixClient.items.query('Import1').find();

  return result.items.map((item) => {
    const communities = (item.community as string | '')
      .split(',')
      .map((e) => e.trim());

    const costTag = costTags.find((e) =>
      (item.cost as string | '').toLowerCase().startsWith(e.toLowerCase())
    );

    let cost: CostTag;

    if (costTag?.toLowerCase() === 'free' || !item.cost) {
      cost = {
        amount: '$0.00',
        tag: 'Free',
        label: 'Free',
      };
    } else {
      const match = (item.cost as string).match(/^([^(]+)\s*\(([^)]+)\)/);

      if (match) {
        cost = {
          tag: match[1].trim(),
          amount: match[2].trim(),
          label: `${match[1].trim()}. ${match[2].trim}`,
        };
      } else {
        cost = {
          tag: costTag || 'Unknown',
          amount: item.cost as string,
          label: item.cost,
        };
      }
    }

    return {
      _id: item._id,
      _createdDate: item._createdDate,
      _updatedDate: item._updatedDate,
      title: (item.title as string) || '',
      cost: cost,
      duration: (item.time as string) || '',
      community: communities || [],
      body: (item.body as string) || '',
    };
  });
};
