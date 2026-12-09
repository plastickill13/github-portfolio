// Logos shown beside the names in the Skills section. Files live in public/logos.
// They keep their brand colours; black or white marks switch with the theme.
// BeautifulSoup is missing on purpose: the project has no official logo.

type SkillLogo = {
  src: string
  /** Width at the shared 16px height. Defaults to 16. */
  width?: number
  /** Colour of a black or white file, so it can be inverted for the other theme. */
  mono?: "black" | "white"
  /** Puts a white tile behind a logo that is too dark for the dark theme. */
  tile?: boolean
}

export const skillLogos: Record<string, SkillLogo> = {
  // Devicon 2.18.0 (MIT)
  PHP: { src: "/logos/php.svg", width: 30 }, // empty space above and below trimmed
  Java: { src: "/logos/java.svg", tile: true },
  C: { src: "/logos/c.svg" },
  Python: { src: "/logos/python.svg" },
  HTML: { src: "/logos/html.svg" },
  CSS: { src: "/logos/css.svg" },
  JavaScript: { src: "/logos/javascript.svg" },
  TypeScript: { src: "/logos/typescript.svg" },
  React: { src: "/logos/react.svg" },
  "Tailwind CSS": { src: "/logos/tailwindcss.svg" },
  Supabase: { src: "/logos/supabase.svg" },
  MySQL: { src: "/logos/mysql.svg", tile: true },
  SQLite: { src: "/logos/sqlite.svg", tile: true },
  Selenium: { src: "/logos/selenium.svg", tile: true },
  Windows: { src: "/logos/windows.svg" },
  Trello: { src: "/logos/trello.svg" },
  "VS Code": { src: "/logos/vscode.svg" },
  "Android Studio": { src: "/logos/android-studio.svg" },

  // Simple Icons 16.40.0 (CC0); Asana and Discord are filled with their brand colour
  WordPress: { src: "/logos/wordpress.svg", mono: "black" },
  "Next.js": { src: "/logos/nextjs.svg", mono: "black" },
  macOS: { src: "/logos/apple.svg", mono: "black" },
  GitHub: { src: "/logos/github.svg", mono: "black" },
  Asana: { src: "/logos/asana.svg" },
  Discord: { src: "/logos/discord.svg" },

  // The products' own sites
  "Go High Level (GHL)": { src: "/logos/gohighlevel.png" }, // gohighlevel.com site icon
  "Zoho People": { src: "/logos/zoho-people.svg" }, // zohowebstatic.com/sites/zweb/images/producticon/people.svg
  Zoom: { src: "/logos/zoom.png" }, // zoom.com site icon
  "Orca.dev": { src: "/logos/orca.svg", width: 25, mono: "white" }, // orca.dev/logo.svg; the Orca app inverts it in light mode too
  Obsidian: { src: "/logos/obsidian.svg" }, // obsidian.md/brand
  ClickUp: { src: "/logos/clickup.svg" }, // clickup.com/brand
  Circle: { src: "/logos/circle.png" }, // circle.so site icon (the community platform)
}
