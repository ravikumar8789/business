export type Photo = { id: string; alt: string };

export type Theme = {
  /** Page background, card surface, text, secondary text, hairlines. */
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  line: string;
  /** Main brand colour and the text colour that sits on it. */
  accent: string;
  accentInk: string;
  /** Second colour for small highlights. */
  accent2: string;
  /** Dark band colour (menu or plans section) and its text. */
  band: string;
  bandInk: string;
  display: string;
  body: string;
  radius: string;
  fontsHref: string;
  /** Uppercase, tightly set display headings (gyms). */
  loud?: boolean;
};

export type MenuItem = { name: string; note: string; price: number };
export type MenuTab = { key: string; label: string; photo: Photo; items: MenuItem[] };

export type Menu = {
  kind: "menu";
  kicker: string;
  title: string;
  lead: string;
  tabs: MenuTab[];
  cta: string;
  /** Optional free-text line kept with the order, like a cake message. */
  noteLabel?: string;
  notePlaceholder?: string;
  footnote: string;
};

export type Goal = { key: string; label: string; line: string; week: [string, string][]; suggest: string };

export type Plans = {
  kind: "plans";
  kicker: string;
  title: string;
  lead: string;
  goals: Goal[];
  cta: string;
  plans: { name: string; price: string; per: string; points: string[]; best?: boolean }[];
  footnote: string;
};

export type DemoConfig = {
  slug: string;
  name: string;
  logo: string;
  area: string;
  theme: Theme;
  heroStyle: "split" | "full";
  hero: {
    kicker: string;
    /** Words wrapped in *stars* get the highlight colour. */
    title: string;
    lead: string;
    photo: Photo;
    primary: string;
    secondary: string;
    sticker?: string;
  };
  facts: { big: string; small: string }[];
  strip: string[];
  about: { kicker: string; title: string; text: string; points: string[]; photo: Photo };
  features: { kicker: string; title: string; cards: { title: string; text: string; photo: Photo }[] };
  interactive: Menu | Plans;
  gallery: { kicker: string; title: string; photos: Photo[] };
  reviews: { title: string; themes: { title: string; text: string }[] };
  visit: {
    title: string;
    hours: string;
    /** Minutes after IST midnight. A close past midnight is written above 1440. */
    open: number;
    close: number;
    closedDay?: number;
    address: string;
    note: string;
  };
  bar: [string, string, string];
};
