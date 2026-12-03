import "server-only";
import { query } from "@/lib/datocms";

export type Asset = {
  url: string;
  width: number | null;
  height: number | null;
  alt: string | null;
  mimeType: string;
};

export type ButtonBlock = {
  id: string;
  label: string;
  linkType: "page" | "project" | "url";
  page: { slug: string } | null;
  project: { slug: string } | null;
  url: string | null;
  openInNewTab: boolean;
  style: "primary" | "outline" | "text";
};

export type FeaturedProject = {
  slug: string;
  title: string;
  structuralSystem: string;
  featuredImage: Asset;
  /** Colour version, shown on hover. */
  thumbnailColour: Asset | null;
};

export type SplitColumn = {
  id: string;
  image: Asset | null;
  heading: string | null;
  subheading: string | null;
  body: string | null;
  buttons: ButtonBlock[];
};

type Block<Name extends string, Fields> = {
  __typename: Name;
  id: string;
} & Fields;

type WithButtons = { buttons: ButtonBlock[] };

export type Section =
  | Block<
      "HeroSectionRecord",
      WithButtons & {
        heroImages: { id: string; image: Asset; colourImage: Asset }[];
      }
    >
  | Block<"SplitBlockRecord", { columns: SplitColumn[] }>
  | Block<
      "FullImageBlockRecord",
      { image: Asset; layout: "natural" | "wide" }
    >
  | Block<
      "CollageBlockRecord",
      { collageImages: Asset[]; text: string | null; reversed: boolean }
    >
  | Block<
      "QuoteSectionRecord",
      WithButtons & { text: string; quotationMarks: boolean }
    >
  | Block<
      "StatementSectionRecord",
      WithButtons & {
        text: string;
        highlight: string | null;
        size: "medium" | "large";
      }
    >
  | Block<
      "ServiceListSectionRecord",
      WithButtons & {
        heading: string;
        image: Asset | null;
        services: { id: string; title: string }[];
      }
    >
  | Block<"ButtonGroupSectionRecord", WithButtons>
  | Block<
      "FeaturedProjectsSectionRecord",
      WithButtons & {
        heading: string;
        projects: FeaturedProject[];
        pageSize: number | null;
      }
    >
  | Block<"ProjectGridSectionRecord", { showFilter: boolean }>
  | Block<"ProjectSliderSectionRecord", { heading: string }>
  | Block<"ContactFormSectionRecord", { submitLabel: string }>;

export type Seo = {
  title: string | null;
  description: string | null;
  image: Asset | null;
} | null;

export type Page = {
  title: string;
  slug: string;
  heading: string;
  headingHighlight: string | null;
  headingDisplay: "hidden" | "hero" | "label";
  sections: Section[];
  seo: Seo;
};

export type ProjectCard = {
  slug: string;
  title: string;
  structuralSystem: string;
  year: string;
  materials: { name: string }[];
  thumbnail: Asset;
  thumbnailColour: Asset;
  sliderImage: Asset;
};

export type Project = {
  slug: string;
  title: string;
  structuralSystem: string;
  facts: { id: string; label: string; value: string }[];
  heroImage: Asset;
  splineScene: string | null;
  content: Section[];
  seo: Seo;
};

export type Site = {
  siteName: string;
  shortName: string;
  description: string;
  phone: string;
  email: string;
  address: string;
  logoHeader: Asset;
  logoFooter: Asset;
  headerLinks: ButtonBlock[];
  footerLinks: ButtonBlock[];
};

const ASSET = `fragment Asset on FileField { url width height alt mimeType }`;

const BUTTON = `fragment Button on ButtonRecord {
  id label linkType url openInNewTab style
  page { slug }
  project { slug }
}`;

const SPLIT = `... on SplitBlockRecord {
  id
  columns {
    id heading subheading body
    image { ...Asset }
    buttons { ...Button }
  }
}`;

// Fields that share a name but not a type are aliased (heroImages, collageImages).
const CONTENT_SECTIONS = `
  __typename
  ${SPLIT}
  ... on FullImageBlockRecord { id layout image { ...Asset } }
  ... on CollageBlockRecord { id text reversed collageImages: images { ...Asset } }
  ... on QuoteSectionRecord { id text quotationMarks buttons { ...Button } }
  ... on StatementSectionRecord { id text highlight size buttons { ...Button } }
  ... on ServiceListSectionRecord {
    id heading
    image { ...Asset }
    services { id title }
    buttons { ...Button }
  }
  ... on ButtonGroupSectionRecord { id buttons { ...Button } }
`;

const SEO = `seo { title description image { ...Asset } }`;

export async function getPage(slug: string) {
  const data = await query<{ page: Page | null }>(
    `query Page($slug: String) {
      page(filter: { slug: { eq: $slug } }) {
        title slug heading headingHighlight headingDisplay
        ${SEO}
        sections {
          ${CONTENT_SECTIONS}
          ... on HeroSectionRecord {
            id
            heroImages: images {
              id
              image { ...Asset }
              colourImage { ...Asset }
            }
            buttons { ...Button }
          }
          ... on FeaturedProjectsSectionRecord {
            id heading pageSize
            projects {
              slug title structuralSystem
              featuredImage { ...Asset }
              thumbnailColour { ...Asset }
            }
            buttons { ...Button }
          }
          ... on ProjectGridSectionRecord { id showFilter }
          ... on ProjectSliderSectionRecord { id heading }
          ... on ContactFormSectionRecord { id submitLabel }
        }
      }
    }
    ${ASSET} ${BUTTON}`,
    { slug },
  );
  return data.page;
}

export async function getPageSlugs() {
  const data = await query<{ allPages: { slug: string }[] }>(
    `{ allPages(first: 100) { slug } }`,
  );
  return data.allPages.map((page) => page.slug);
}

/** Projects in the order set in DatoCMS. */
export async function getProjectCards() {
  const data = await query<{ allProjects: ProjectCard[] }>(
    `{
      allProjects(first: 100, orderBy: position_ASC) {
        slug title structuralSystem year
        materials { name }
        thumbnail { ...Asset }
        thumbnailColour { ...Asset }
        sliderImage { ...Asset }
      }
    }
    ${ASSET}`,
  );
  return data.allProjects;
}

export async function getMaterialNames() {
  const data = await query<{ allMaterials: { name: string }[] }>(
    `{ allMaterials(orderBy: position_ASC) { name } }`,
  );
  return data.allMaterials.map((material) => material.name);
}

export async function getProject(slug: string) {
  const data = await query<{ project: Project | null }>(
    `query Project($slug: String) {
      project(filter: { slug: { eq: $slug } }) {
        slug title structuralSystem splineScene
        facts { id label value }
        heroImage { ...Asset }
        content { ${CONTENT_SECTIONS} }
        ${SEO}
      }
    }
    ${ASSET} ${BUTTON}`,
    { slug },
  );
  return data.project;
}

export async function getSite() {
  const data = await query<{ globalSetting: Site | null }>(
    `{
      globalSetting {
        siteName shortName description phone email address
        logoHeader { ...Asset }
        logoFooter { ...Asset }
        headerLinks { ...Button }
        footerLinks { ...Button }
      }
    }
    ${ASSET} ${BUTTON}`,
  );
  if (!data.globalSetting) {
    throw new Error("Publish the Global settings record in DatoCMS");
  }
  return data.globalSetting;
}
