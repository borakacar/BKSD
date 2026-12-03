/**
 * The DatoCMS structure: pages and projects are built from section blocks, and
 * every link is the same `button` block. Safe to run again.
 */
const PLUGIN = "datocms-plugin-dropdown-conditional-fields-v2";
/** First-draft singletons, replaced by the `page` model. */
const OBSOLETE = ["home_page", "projects_page", "about_page", "contact_page"];

const required = { required: {} };

const field = (api_key, label, field_type, validators = {}, extra = {}) => ({
  api_key,
  label,
  field_type,
  validators,
  ...extra,
});
const text = (key, label, validators, extra) =>
  field(key, label, "string", validators, extra);
const longText = (key, label, validators) =>
  field(key, label, "text", validators);
const image = (key, label, validators) =>
  field(key, label, "file", validators);
const toggle = (key, label) => field(key, label, "boolean");
const seo = field("seo", "SEO", "seo");
const slug = field("slug", "Slug", "slug", { required: {}, unique: {} });

/** Dropdown. `options` is [value, label]; the first one is the default. */
const select = (key, label, options) =>
  field(
    key,
    label,
    "string",
    { required: {}, enum: { values: options.map(([value]) => value) } },
    {
      default_value: options[0][0],
      appearance: {
        editor: "string_select",
        parameters: {
          options: options.map(([value, name]) => ({ value, label: name })),
        },
        addons: [],
      },
    },
  );

// `ids` maps a model api_key to its id.
const blocks = (key, label, allowed) => (ids) =>
  field(key, label, "rich_text", {
    rich_text_blocks: { item_types: allowed.map((name) => ids[name]) },
  });
const reference = (type) => (key, label, allowed, validators) => (ids) =>
  field(key, label, type, {
    [type === "link" ? "item_item_type" : "items_item_type"]: {
      item_types: allowed.map((name) => ids[name]),
    },
    ...validators,
  });
const link = reference("link");
const links = reference("links");
const buttons = blocks("buttons", "Buttons", ["button"]);

const CONTENT_SECTIONS = [
  "split_block",
  "full_image_block",
  "collage_block",
  "quote_section",
  "statement_section",
  "service_list_section",
  "button_group_section",
];
const PAGE_SECTIONS = [
  "hero_section",
  ...CONTENT_SECTIONS,
  "featured_projects_section",
  "project_grid_section",
  "project_slider_section",
  "contact_form_section",
];

const block = (api_key, name, fields) => ({
  api_key,
  name,
  fields,
  modular_block: true,
});
const model = (api_key, name, fields, options = {}) => ({
  api_key,
  name,
  fields,
  draft_mode_active: true,
  ...options,
});

export const models = [
  block("button", "Button", [
    text("label", "Label", required),
    select("link_type", "Link type", [
      ["page", "Page"],
      ["project", "Project"],
      ["url", "URL"],
    ]),
    link("page", "Page", ["page"]),
    link("project", "Project", ["project"]),
    text("url", "URL (https://, mailto:, tel: or /path)"),
    toggle("open_in_new_tab", "Open in new tab"),
    select("style", "Style", [
      ["primary", "Primary"],
      ["outline", "Outline"],
      ["text", "Text link"],
    ]),
  ]),
  block("hero_image", "Hero image", [
    image("image", "Image", required),
    image("colour_image", "Colour image", required),
  ]),
  block("service", "Service", [text("title", "Title", required)]),
  block("fact", "Project fact", [
    text("label", "Label", required),
    text("value", "Value", required),
  ]),
  block("split_column", "Column", [
    image("image", "Image"),
    text("heading", "Heading"),
    text("subheading", "Subheading"),
    longText("body", "Text (blank line between paragraphs)"),
    buttons,
  ]),
  block("hero_section", "Hero images", [
    blocks("images", "Images", ["hero_image"]),
    buttons,
  ]),
  block("split_block", "Two columns (text / image)", [
    blocks("columns", "Columns", ["split_column"]),
  ]),
  block("full_image_block", "Full width image", [
    image("image", "Image", required),
    select("layout", "Shape", [
      ["natural", "Original"],
      ["wide", "Wide crop"],
    ]),
  ]),
  block("collage_block", "Collage", [
    field("images", "Images (exactly three)", "gallery", {
      size: { eq: 3 },
    }),
    longText("text", "Text"),
    toggle("reversed", "Tall image on the left"),
  ]),
  block("quote_section", "Large quote", [
    longText("text", "Text", required),
    toggle("quotation_marks", "Show quotation marks"),
    buttons,
  ]),
  block("statement_section", "Statement", [
    longText("text", "Text (blank line between paragraphs)", required),
    text("highlight", "Words to highlight"),
    select("size", "Size", [
      ["medium", "Medium"],
      ["large", "Large"],
    ]),
    buttons,
  ]),
  block("service_list_section", "Service list", [
    text("heading", "Heading", required),
    image("image", "Image"),
    blocks("services", "Services", ["service"]),
    buttons,
  ]),
  block("button_group_section", "Buttons", [buttons]),
  block("featured_projects_section", "Featured projects", [
    text("heading", "Heading", required),
    links("projects", "Projects, in order", ["project"]),
    field("page_size", "Projects per 'load more'", "integer"),
    buttons,
  ]),
  block("project_grid_section", "Project grid", [
    toggle("show_filter", "Show material filter"),
  ]),
  block("project_slider_section", "Project slider", [
    text("heading", "Heading", required),
  ]),
  block("contact_form_section", "Contact form", [
    text("submit_label", "Button label", required),
  ]),

  model(
    "material",
    "Material",
    [text("name", "Name", required), slug],
    { sortable: true },
  ),
  model(
    "project",
    "Project",
    [
      text("title", "Title", required),
      slug,
      text("structural_system", "Structural system", required),
      links("materials", "Materials", ["material"]),
      text("year", "Year / status", required),
      blocks("facts", "Facts", ["fact"]),
      image("hero_image", "Hero image", required),
      image("featured_image", "Home page image", required),
      image("thumbnail", "Listing image", required),
      image("thumbnail_colour", "Listing image, colour", required),
      image("slider_image", "Slider image", required),
      text("spline_scene", "Spline 3D scene URL"),
      blocks("content", "Sections", CONTENT_SECTIONS),
      seo,
    ],
    { sortable: true },
  ),
  model("page", "Page", [
    text("title", "Title", required),
    // "home" is served at /
    slug,
    text("heading", "Heading (the page's only H1)", required),
    text("heading_highlight", "Words to highlight in the heading"),
    select("heading_display", "Heading style", [
      ["hidden", "Hidden (search and screen readers only)"],
      ["hero", "Large"],
      ["label", "Small label"],
    ]),
    blocks("sections", "Sections", PAGE_SECTIONS),
    seo,
  ]),
  model(
    "global_setting",
    "Global settings",
    [
      text("site_name", "Site name", required),
      text("short_name", "Short name", required),
      longText("description", "Description", required),
      text("phone", "Phone", required),
      text("email", "Email", required),
      longText("address", "Address", required),
      image("logo_header", "Header logo", required),
      image("logo_footer", "Footer logo", required),
      blocks("header_links", "Header menu", ["button"]),
      blocks("footer_links", "Footer menu", ["button"]),
    ],
    { singleton: true },
  ),
];

async function removeObsolete(client) {
  for (const type of await client.itemTypes.list()) {
    if (!OBSOLETE.includes(type.api_key)) continue;
    const records = await client.items.list({
      filter: { type: type.api_key },
      version: "current",
    });
    if (records.length > 0) {
      console.log(`kept ${type.api_key}: it has records`);
      continue;
    }
    await client.itemTypes.destroy(type.id);
    console.log(`removed empty model ${type.api_key}`);
  }
}

/** Shows page / project / url depending on the button's link type. */
async function setUpConditionalFields(client, buttonId) {
  const plugins = await client.plugins.list();
  let plugin = plugins.find((p) => p.package_name === PLUGIN);
  if (!plugin) {
    plugin = await client.plugins.create({ package_name: PLUGIN });
    console.log(`installed plugin ${PLUGIN} ${plugin.package_version ?? ""}`);
  }

  const trigger = (await client.fields.list(buttonId)).find(
    (f) => f.api_key === "link_type",
  );
  if (trigger.appearance.addons.some((a) => a.id === plugin.id)) return;

  await client.fields.update(trigger.id, {
    appearance: {
      ...trigger.appearance,
      addons: [
        {
          id: plugin.id,
          field_extension: "conditionalFields",
          parameters: {
            rules: ["page", "project", "url"].map((value) => ({
              value,
              fields: [value],
            })),
          },
        },
      ],
    },
  });
  console.log("configured conditional button fields");
}

export async function applySchema(client) {
  await removeObsolete(client);

  const existing = await client.itemTypes.list();
  const ids = Object.fromEntries(existing.map((t) => [t.api_key, t.id]));

  // All models first, because buttons and pages refer to each other.
  for (const { fields: _fields, ...definition } of models) {
    if (ids[definition.api_key]) continue;
    ids[definition.api_key] = (await client.itemTypes.create(definition)).id;
    console.log(`created model ${definition.api_key}`);
  }

  for (const { api_key, fields } of models) {
    const present = new Map(
      (await client.fields.list(ids[api_key])).map((f) => [f.api_key, f]),
    );
    for (const entry of fields) {
      const definition = typeof entry === "function" ? entry(ids) : entry;
      const current = present.get(definition.api_key);
      if (!current) {
        await client.fields.create(ids[api_key], definition);
        console.log(`  added ${api_key}.${definition.api_key}`);
        continue;
      }
      // Widen the list of allowed blocks on fields that already exist.
      const wanted = definition.validators.rich_text_blocks?.item_types;
      const allowed = current.validators?.rich_text_blocks?.item_types ?? [];
      if (wanted && wanted.some((id) => !allowed.includes(id))) {
        await client.fields.update(current.id, {
          label: definition.label,
          validators: definition.validators,
        });
        console.log(`  updated ${api_key}.${definition.api_key}`);
      }
    }
  }

  await setUpConditionalFields(client, ids.button);
  return ids;
}
