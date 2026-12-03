/** Static site settings. These move to DatoCMS in a later step. */
export const siteConfig = {
  name: "BK Structural Design",
  shortName: "BKSD",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "From concept to construction, delivering expert structural design for projects of all scales.",
  nav: [
    { label: "Projects", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  contact: {
    phone: "+90 212 343 34 85",
    phoneHref: "tel:+902123433485",
    email: "info@bksd.studio",
    address:
      "Sadi Konuralp Cad. Eczacıbaşı Binası No:5, 34433 Beyoğlu/İstanbul, Turkey",
  },
  // Temporary: served from the Webflow CDN until the files are moved.
  logo: {
    header:
      "https://cdn.prod.website-files.com/6773cd6c3f08400a3482e51f/677d2ad2ade2fa312300a8c2_bk_logo.svg",
    footer:
      "https://cdn.prod.website-files.com/6773cd6c3f08400a3482e51f/677e9733cdfff3fed83263ce_footer_logo.svg",
  },
} as const;
