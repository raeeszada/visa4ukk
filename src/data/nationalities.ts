export interface Nationality { code: string; name: string }

const list: [string, string][] = [
  ["gb", "United Kingdom"], ["us", "United States"], ["ca", "Canada"], ["au", "Australia"],
  ["nz", "New Zealand"], ["ie", "Ireland"], ["pk", "Pakistan"], ["in", "India"],
  ["bd", "Bangladesh"], ["lk", "Sri Lanka"], ["np", "Nepal"], ["af", "Afghanistan"],
  ["ae", "United Arab Emirates"], ["sa", "Saudi Arabia"], ["qa", "Qatar"], ["om", "Oman"],
  ["bh", "Bahrain"], ["kw", "Kuwait"], ["jo", "Jordan"], ["eg", "Egypt"], ["iq", "Iraq"],
  ["ir", "Iran"], ["tr", "Türkiye"], ["my", "Malaysia"], ["sg", "Singapore"], ["id", "Indonesia"],
  ["th", "Thailand"], ["vn", "Vietnam"], ["ph", "Philippines"], ["cn", "China"], ["jp", "Japan"],
  ["kr", "South Korea"], ["ng", "Nigeria"], ["gh", "Ghana"], ["ke", "Kenya"], ["za", "South Africa"],
  ["ma", "Morocco"], ["dz", "Algeria"], ["br", "Brazil"], ["mx", "Mexico"], ["ru", "Russia"],
  ["ua", "Ukraine"], ["de", "Germany"], ["fr", "France"], ["it", "Italy"], ["es", "Spain"],
  ["nl", "Netherlands"], ["pl", "Poland"], ["ro", "Romania"], ["pt", "Portugal"], ["se", "Sweden"],
];

export const NATIONALITIES: Nationality[] = list
  .map(([code, name]) => ({ code, name }))
  .sort((a, b) => a.name.localeCompare(b.name));

export const NAT_BY_CODE: Record<string, Nationality> = Object.fromEntries(
  NATIONALITIES.map((n) => [n.code, n]),
);
