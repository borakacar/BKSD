/**
 * Copies the content in ./seed (taken from Webflow) into DatoCMS and publishes it. Records that
 * already exist are left untouched, so it can be run again after a failure.
 */
import { readFile } from "node:fs/promises";
import { buildBlockRecord } from "@datocms/cma-client-node";
import { aboutContent } from "./seed/about.ts";
import { homeContent } from "./seed/home.ts";
import { siteConfig } from "./seed/site.ts";
import { dryRun, getClient } from "./client.mjs";
import { applySchema } from "./schema.mjs";

const projects = JSON.parse(
  await readFile(new URL("./seed/projects.json", import.meta.url)),
);

const client = getClient();
const ids = await applySchema(client);
const type = (name) => ({ type: "item_type", id: ids[name] });
const block = (name, attributes) =>
  buildBlockRecord({ item_type: type(name), ...attributes });

const uploads = new Map();
async function upload(url, alt = "") {
  if (!url) return null;
  if (!uploads.has(url)) {
    const result = await client.uploads.createFromUrl({
      url,
      skipCreationIfAlreadyExists: true,
      default_field_metadata: { alt: { en: alt || null } },
    });
    uploads.set(url, result.id);
    console.log(`uploaded ${uploads.size}: ${url.split("/").pop()}`);
  }
  return { upload_id: uploads.get(url) };
}

/** Creates and publishes a record unless `find` already matches one. */
async function ensure(model, find, build) {
  const [found] = await client.items.list({
    filter: { type: model, ...(find && { fields: find }) },
    version: "current",
  });
  if (found) {
    console.log(`kept existing ${model}`);
    return found.id;
  }
  const record = await client.items.create({
    item_type: type(model),
    ...(await build()),
  });
  await client.items.publish(record.id);
  console.log(`published ${model} ${record.title ?? record.name ?? ""}`);
  return record.id;
}

const materialIds = {};
for (const [index, name] of ["Concrete", "Wood", "Steel"].entries()) {
  const slug = name.toLowerCase();
  materialIds[name] = await ensure(
    "material",
    { slug: { eq: slug } },
    async () => ({ name, slug, position: index + 1 }),
  );
}

async function contentBlock(entry, title) {
  if (entry.type === "fullImage") {
    return block("full_image_block", {
      image: await upload(entry.image, `${title} view`),
      layout: "natural",
    });
  }
  if (entry.type === "split") {
    const columns = [];
    for (const column of entry.columns) {
      columns.push(
        block("split_column", {
          image: await upload(column.image, `${title} drawing or detail`),
          heading: column.heading ?? null,
          subheading: column.subheading ?? null,
          body: column.paragraphs?.join("\n\n") ?? null,
        }),
      );
    }
    return block("split_block", { columns });
  }
  const images = [];
  for (const url of entry.images) {
    images.push(await upload(url, `${title} construction view`));
  }
  return block("collage_block", {
    images,
    text: entry.text,
    reversed: entry.reversed,
  });
}

// The model order in DatoCMS follows the Webflow projects listing.
const projectIds = {};
for (const project of projects.toSorted(
  (a, b) => a.listingOrder - b.listingOrder,
)) {
  const { title, slug } = project;
  projectIds[slug] = await ensure(
    "project",
    { slug: { eq: slug } },
    async () => {
      const content = [];
      for (const entry of project.blocks) {
        content.push(await contentBlock(entry, title));
      }
      return {
        title,
        slug,
        position: project.listingOrder + 1,
        structural_system: project.structuralSystem,
        materials: project.materials.map((name) => materialIds[name]),
        year: project.year,
        facts: project.facts.map((fact) => block("fact", fact)),
        hero_image: await upload(project.heroImage, `${title}, exterior view`),
        featured_image: await upload(project.featuredImage, `${title} project`),
        thumbnail: await upload(project.thumbnail, title),
        thumbnail_colour: await upload(project.thumbnailColor, title),
        slider_image: await upload(project.sliderImage, title),
        spline_scene: project.splineScene,
        content,
      };
    },
  );
}

const button = (label, target, style = "text") =>
  block("button", {
    label,
    style,
    open_in_new_tab: false,
    link_type: "page",
    page: target,
  });

const fullImage = async (url, alt, layout) =>
  block("full_image_block", { image: await upload(url, alt), layout });

const slider = () =>
  block("project_slider_section", { heading: "More projects" });

const pages = [
  {
    slug: "home",
    title: "Home",
    heading: [
      homeContent.headline.before,
      homeContent.headline.highlight,
      homeContent.headline.after,
    ].join(" "),
    heading_highlight: homeContent.headline.highlight,
    heading_display: "hero",
    sections: async () => {
      const images = [];
      for (const hero of homeContent.heroImages) {
        images.push(
          block("hero_image", {
            image: await upload(hero.src, hero.alt),
            colour_image: await upload(hero.hoverSrc, hero.alt),
          }),
        );
      }
      return [
        block("hero_section", { images }),
        block("quote_section", {
          text: homeContent.quote,
          quotation_marks: true,
        }),
        block("featured_projects_section", {
          heading: "Selected projects",
          projects: projects.map((project) => projectIds[project.slug]),
          page_size: 3,
        }),
        await fullImage(homeContent.closingImage.src, "", "wide"),
      ];
    },
  },
  {
    slug: "projects",
    title: "Projects",
    heading: "Structural design projects",
    heading_display: "hidden",
    sections: async () => [
      block("project_grid_section", { show_filter: true }),
      block("quote_section", {
        text: "Specializing in structural solutions that balance strength, safety, and creativity for every project.",
        quotation_marks: false,
      }),
    ],
  },
  {
    slug: "about",
    title: "About",
    heading: "About BK Structural Design",
    heading_display: "hidden",
    sections: async () => [
      await fullImage(aboutContent.heroIllustration, "", "natural"),
      block("split_block", {
        columns: [
          block("split_column", {
            image: await upload(
              aboutContent.portrait.src,
              aboutContent.portrait.alt,
            ),
          }),
          block("split_column", { body: aboutContent.introduction }),
        ],
      }),
      block("statement_section", {
        text: aboutContent.statement.join("\n\n"),
        highlight: aboutContent.highlight,
        size: "medium",
      }),
      block("service_list_section", {
        heading: "Services",
        image: await upload(
          aboutContent.servicesImage.src,
          aboutContent.servicesImage.alt,
        ),
        services: aboutContent.services.map((title) =>
          block("service", { title }),
        ),
      }),
      slider(),
    ],
  },
  {
    slug: "contact",
    title: "Contact",
    heading: "Contact",
    heading_display: "label",
    sections: async () => [
      block("statement_section", {
        text: [
          homeContent.headline.before,
          homeContent.headline.highlight,
          homeContent.headline.after,
        ].join(" "),
        highlight: homeContent.headline.highlight,
        size: "large",
      }),
      block("contact_form_section", { submit_label: "Submit" }),
      slider(),
    ],
  },
];

const pageIds = {};
for (const { sections, ...page } of pages) {
  pageIds[page.slug] = await ensure(
    "page",
    { slug: { eq: page.slug } },
    async () => ({ ...page, sections: await sections() }),
  );
}

await ensure("global_setting", null, async () => {
  const menu = () =>
    ["projects", "about", "contact"].map((key) =>
      button(pages.find((page) => page.slug === key).title, pageIds[key]),
    );
  return {
    site_name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    phone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    address: siteConfig.contact.address,
    logo_header: await upload(siteConfig.logo.header, siteConfig.name),
    logo_footer: await upload(siteConfig.logo.footer, siteConfig.name),
    header_links: menu(),
    footer_links: menu(),
  };
});

console.log(
  `\n${dryRun ? "Dry run, nothing was sent." : "Done."} Models: ${Object.keys(ids).length}, assets: ${uploads.size}.`,
);
