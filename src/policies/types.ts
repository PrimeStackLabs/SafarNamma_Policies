export interface PolicyBlock {
  type: 'paragraph' | 'list' | 'subheading' | 'table' | 'blockquote';
  text?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
}

export interface PolicySection {
  id: string;
  heading: string;
  blocks: PolicyBlock[];
}

export interface PolicyDocument {
  slug: string;
  fileName: string;
  title: string;
  category: 'CUSTOMER_POLICY' | 'PARTNER_POLICY' | 'COMPLIANCE_AUDIT';
  version: string;
  lastUpdated: string;
  summary: string;
  sections: PolicySection[];
}
