export interface Heading {
  level: number;
  text: string;
  id: string;
}

export interface SearchDoc {
  slug: string;
  lang: string;
  category: string;
  title: string;
  description: string;
  excerpt: string;
}

export interface GeneratedDoc {
  slug: string;
  lang: string;
  category: string;
  order: number;
  title: string;
  description: string;
  html: string;
  headings: Heading[];
  wikiTitle: string;
  wikiCategory: string;
  editBase: string;
}

export interface GeneratedData {
  docs: GeneratedDoc[];
  searchIndex: SearchDoc[];
}
