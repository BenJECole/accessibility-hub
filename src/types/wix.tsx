/**
 * Represents the Resource collection on the Wix CMS
 * Represents the Resource collection on the Wix CMS
 */
export interface ResourceLink {
  _id: string;
  title: string;
  url: string;
}

export interface WixResource {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  title: string;
  description: string;
  links?: ResourceLink[];
  source?: string;
}

export interface CostTag {
  amount: string;
  tag: string;
  label: string;
}

/**
 * Represents the MyPlan collection on the Wix CMS
 */
export interface WixMyPlanItem {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  title: string;
  cost: CostTag;
  duration: string;
  community: string[];
  body: string;
}

/**
 * Represents the Glossary collection on the Wix CMS
 * Represents the Glossary collection on the Wix CMS
 */
export interface WixGlossaryItem {
  _id: string;
  _createdDate?: Date;
  _updatedDate?: Date;
  name: string;
  definition: string;
  other?: string;
}
