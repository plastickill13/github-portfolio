// Logos shown beside the names in "Tools & Platforms". Files live in public/logos.
// Single-colour marks switch between black and white with the theme; the others keep brand colours.

type ToolLogo = {
  src: string
  /** Width at the shared 14px height. */
  width: number
  /** Colour of a single-colour file, so it can be inverted for the other theme. */
  mono?: "black" | "white"
}

export const toolLogos: Record<string, ToolLogo> = {
  // Simple Icons 16.40.0 (CC0), from developer.android.com/studio
  "Android Studio": { src: "/logos/android-studio.svg", width: 14, mono: "black" },
  // Simple Icons 16.40.0 (CC0), from github.com/logos
  GitHub: { src: "/logos/github.svg", width: 14, mono: "black" },
  // zoho.com: zohowebstatic.com/sites/zweb/images/producticon/people.svg
  "Zoho People": { src: "/logos/zoho-people.svg", width: 14 },
  // Simple Icons 16.40.0 (CC0), from asana.com/brand, in its brand colour
  Asana: { src: "/logos/asana.svg", width: 14 },
  // zoom.com site icon
  Zoom: { src: "/logos/zoom.png", width: 14 },
  // Simple Icons 16.40.0 (CC0), from discord.com/branding, in its brand colour
  Discord: { src: "/logos/discord.svg", width: 14 },
  // orca.dev/logo.svg (stablyai/orca); the Orca app inverts this file in light mode too
  "Orca.dev": { src: "/logos/orca.svg", width: 22, mono: "white" },
  // obsidian.md/brand
  Obsidian: { src: "/logos/obsidian.svg", width: 14 },
}
