import type { Access, Country, Plan, Region, VisaKind } from "../types";

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type Row = [name: string, iso: string, wiki: string, fee: number, min: number, max: number, access?: Access];

const make = (region: Region, base: Access, rows: Row[]): Country[] =>
  rows.map(([name, iso, wiki, fee, min, max, access]) => ({
    slug: slugify(name), name, iso, region, wiki, fee, days: [min, max], access: access ?? base,
  }));

/* NOTE: access rules and fees below are SAMPLE data so the UI works.
   Verify against official embassy / government sources before going live. */

const SCHENGEN_ACCESS: Access = { free: ["WEST", "EU", "ae", "my", "br", "mx"] };

const schengen = make("schengen", SCHENGEN_ACCESS, [
  ["Austria", "at", "Schönbrunn Palace", 90, 10, 15],
  ["Belgium", "be", "Grand-Place", 90, 10, 15],
  ["Bulgaria", "bg", "Alexander Nevsky Cathedral, Sofia", 90, 10, 15],
  ["Croatia", "hr", "Dubrovnik", 90, 10, 15],
  ["Czechia", "cz", "Prague", 90, 10, 15],
  ["Denmark", "dk", "Nyhavn", 90, 10, 15],
  ["Estonia", "ee", "Tallinn", 90, 10, 15],
  ["Finland", "fi", "Helsinki Cathedral", 90, 10, 15],
  ["France", "fr", "Eiffel Tower", 90, 10, 15],
  ["Germany", "de", "Brandenburg Gate", 90, 10, 15],
  ["Greece", "gr", "Acropolis of Athens", 90, 10, 15],
  ["Hungary", "hu", "Hungarian Parliament Building", 90, 10, 15],
  ["Iceland", "is", "Hallgrímskirkja", 90, 10, 15],
  ["Italy", "it", "Colosseum", 90, 10, 15],
  ["Latvia", "lv", "Riga", 90, 10, 15],
  ["Liechtenstein", "li", "Vaduz Castle", 90, 10, 15],
  ["Lithuania", "lt", "Vilnius", 90, 10, 15],
  ["Luxembourg", "lu", "Luxembourg City", 90, 10, 15],
  ["Malta", "mt", "Valletta", 90, 10, 15],
  ["Netherlands", "nl", "Amsterdam", 90, 10, 15],
  ["Norway", "no", "Geirangerfjord", 90, 10, 15],
  ["Poland", "pl", "Warsaw", 90, 10, 15],
  ["Portugal", "pt", "Belém Tower", 90, 10, 15],
  ["Romania", "ro", "Palace of the Parliament", 90, 10, 15],
  ["Slovakia", "sk", "Bratislava Castle", 90, 10, 15],
  ["Slovenia", "si", "Lake Bled", 90, 10, 15],
  ["Spain", "es", "Sagrada Família", 90, 10, 15],
  ["Sweden", "se", "Stockholm", 90, 10, 15],
  ["Switzerland", "ch", "Matterhorn", 90, 10, 15],
]);

const arabian = make("arabian", {}, [
  ["United Arab Emirates", "ae", "Burj Khalifa", 95, 3, 7, { free: ["WEST", "EU", "GULF", "my", "cn"] }],
  ["Saudi Arabia", "sa", "Kingdom Centre", 120, 3, 7, { free: ["GULF"], evisa: ["WEST", "EU", "my", "tr", "cn"] }],
  ["Qatar", "qa", "Museum of Islamic Art, Doha", 60, 3, 7, { free: ["WEST", "EU", "GULF", "my", "tr"] }],
  ["Oman", "om", "Sultan Qaboos Grand Mosque", 70, 3, 7, { free: ["GULF"], evisa: ["WEST", "EU", "my", "tr", "cn", "in"] }],
  ["Bahrain", "bh", "Bahrain World Trade Center", 45, 3, 7, { free: ["GULF"], evisa: ["WEST", "EU", "my", "tr", "in"] }],
  ["Kuwait", "kw", "Kuwait Towers", 65, 3, 7, { free: ["GULF"], evisa: ["WEST", "EU"] }],
  ["Jordan", "jo", "Petra", 55, 3, 7, { arrival: ["WEST", "EU", "GULF", "my", "tr"] }],
  ["Egypt", "eg", "Giza pyramid complex", 50, 3, 7, { arrival: ["WEST", "EU", "GULF", "my", "tr"], evisa: ["in", "cn"] }],
]);

const asian = make("asian", {}, [
  ["Turkey", "tr", "Hagia Sophia", 60, 3, 5, { free: ["gb", "ie", "EU", "jp", "kr", "sg", "my", "ae", "qa", "om", "bh", "kw", "sa", "jo", "az"], evisa: ["us", "ca", "au", "nz", "in", "cn"] }],
  ["Malaysia", "my", "Petronas Towers", 40, 3, 5, { free: ["WEST", "EU", "GULF", "tr", "th", "id"], evisa: ["in", "cn"] }],
  ["Thailand", "th", "Wat Arun", 50, 3, 5, { free: ["WEST", "EU", "GULF", "my", "in", "cn"] }],
  ["Singapore", "sg", "Marina Bay Sands", 30, 3, 5, { free: ["WEST", "EU", "GULF", "my", "id", "th", "vn", "ph"] }],
  ["Indonesia", "id", "Borobudur", 45, 3, 5, { arrival: ["WEST", "EU", "GULF", "my", "th", "in", "cn", "tr"] }],
  ["Japan", "jp", "Mount Fuji", 35, 3, 5, { free: ["WEST", "EU", "my", "th", "ae"] }],
  ["South Korea", "kr", "Gyeongbokgung", 55, 3, 7, { free: ["WEST", "EU", "my", "ae", "tr"] }],
  ["Sri Lanka", "lk", "Sigiriya", 35, 3, 5, { eta: ["WEST", "EU", "GULF", "in", "cn", "my", "tr"] }],
  ["Vietnam", "vn", "Hạ Long Bay", 40, 3, 5, { free: ["gb", "jp", "kr", "sg", "my", "th", "id", "de", "fr", "it", "es"], evisa: ["us", "ca", "au", "nz", "ie", "in", "cn"] }],
  ["China", "cn", "Great Wall of China", 80, 4, 8, { free: ["gb", "EU", "au", "nz", "ca", "jp", "kr", "my", "sg", "th", "ae", "sa", "qa", "om", "bh", "kw"] }],
  ["India", "in", "Taj Mahal", 50, 3, 5, { evisa: ["WEST", "EU", "GULF", "my", "th", "id", "vn", "tr"] }],
  ["Azerbaijan", "az", "Flame Towers", 40, 3, 5, { free: ["tr"], evisa: ["WEST", "EU", "GULF", "my", "in", "cn"] }],
]);

const west = make("west", {}, [
  ["United Kingdom", "gb", "Big Ben", 150, 15, 30, { free: ["ie"], eta: ["WEST", "EU", "GULF", "jo", "br", "mx"] }],
  ["United States", "us", "Statue of Liberty", 185, 15, 30, { eta: ["gb", "ie", "au", "nz", "jp", "kr", "sg", "EU"] }],
  ["Canada", "ca", "Parliament Hill", 100, 15, 30, { free: ["us"], eta: ["WEST", "EU"] }],
  ["Australia", "au", "Sydney Opera House", 120, 10, 20, { eta: ["WEST", "EU", "my"] }],
  ["New Zealand", "nz", "Milford Sound", 90, 10, 20, { free: ["au"], eta: ["WEST", "EU"] }],
  ["Ireland", "ie", "Cliffs of Moher", 90, 10, 20, { free: ["WEST", "EU"] }],
]);

export const COUNTRIES: Country[] = [...schengen, ...arabian, ...asian, ...west];
export const BY_SLUG: Record<string, Country> = Object.fromEntries(COUNTRIES.map((c) => [c.slug, c]));
export const byRegion = (r: Region) => COUNTRIES.filter((c) => c.region === r);

export const REGIONS: { id: Region; title: string; subtitle: string; icon: "landmark" | "sun" | "mountain" | "globe" }[] = [
  { id: "schengen", title: "Schengen countries", subtitle: `One visa, ${schengen.length} European countries.`, icon: "landmark" },
  { id: "arabian", title: "Arabian countries", subtitle: "Gulf and Middle East destinations.", icon: "sun" },
  { id: "asian", title: "Asian countries", subtitle: "Popular destinations across Asia.", icon: "mountain" },
  { id: "west", title: "UK, USA and more", subtitle: "Popular long-haul destinations.", icon: "globe" },
];
export const REGION_TITLE: Record<Region, string> = Object.fromEntries(REGIONS.map((r) => [r.id, r.title])) as Record<Region, string>;

export function plansFor(c: Country): Plan[] {
  const w = c.region === "west";
  const sch = c.region === "schengen";
  const mk = (kind: VisaKind, label: string, stay: string, validity: string, entry: string, mult: number): Plan => ({
    kind, label, stay, validity, entry, fee: Math.round(c.fee * mult),
  });
  return [
    mk("tourist", "Tourist", w ? "180 days" : sch ? "90 days" : "30 days", w ? "180 days" : sch ? "180 days" : "30 days", "Single", 1),
    mk("business", "Business", w ? "180 days" : sch ? "90 days" : "30 days", w ? "2 years" : sch ? "1 year" : "90 days", "Multiple", 1.5),
    mk("transit", "Transit", sch ? "5 days" : "96 hours", sch ? "15 days" : "15 days", "Single", 0.6),
  ];
}
