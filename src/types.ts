export type Region = "schengen" | "arabian" | "asian" | "west";
export type VisaKind = "tourist" | "business" | "transit";

/** Tokens are lowercase ISO codes ("us") or group names ("WEST", "EU", "GULF"). */
export interface Access {
  free?: string[];
  eta?: string[];
  evisa?: string[];
  arrival?: string[];
}

export interface Country {
  slug: string;
  name: string;
  iso: string;
  region: Region;
  /** Wikipedia article title used to fetch the photo. */
  wiki: string;
  /** Government + service fee per traveller (see CURRENCY in config.ts). */
  fee: number;
  /** [min, max] processing days. */
  days: [number, number];
  access: Access;
}

export interface Plan {
  kind: VisaKind;
  label: string;
  stay: string;
  validity: string;
  entry: string;
  fee: number;
}
