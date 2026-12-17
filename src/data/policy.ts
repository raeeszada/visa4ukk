import type { Country, VisaKind } from "../types";
import { NAT_BY_CODE } from "./nationalities";

export const GROUPS: Record<string, string[]> = {
  WEST: ["gb", "us", "ca", "au", "nz", "ie", "jp", "kr", "sg"],
  EU: ["at", "be", "bg", "hr", "cy", "cz", "dk", "ee", "fi", "fr", "de", "gr", "hu", "is", "it", "lv", "li", "lt", "lu", "mt", "nl", "no", "pl", "pt", "ro", "sk", "si", "es", "se", "ch"],
  GULF: ["ae", "sa", "qa", "om", "bh", "kw"],
};

const has = (tokens: string[] | undefined, code: string) =>
  !!tokens && tokens.some((t) => t === code || GROUPS[t]?.includes(code));

export type Status = "home" | "visa-free" | "eta" | "e-visa" | "on-arrival" | "visa-required";

export interface Policy {
  status: Status;
  label: string;
  headline: string;
  points: string[];
  needsApplication: boolean;
  tone: "good" | "info" | "warn";
}

export function getPolicy(natCode: string, c: Country, kind: VisaKind = "tourist"): Policy {
  const nat = NAT_BY_CODE[natCode]?.name ?? natCode.toUpperCase();
  const a = c.access;
  const [dMin, dMax] = c.days;
  const passport = "Your passport must be valid for at least 6 months from your arrival date.";

  if (natCode === c.iso) {
    return { status: "home", label: "Your own country", headline: `You're a ${nat} national`, tone: "good", needsApplication: false,
      points: ["No visa is needed to enter your own country.", "Pick a different nationality to preview requirements for another traveller."] };
  }

  let status: Status = "visa-required";
  if (c.region === "schengen" && GROUPS.EU.includes(natCode)) status = "visa-free";
  else if (has(a.free, natCode)) status = "visa-free";
  else if (has(a.eta, natCode)) status = "eta";
  else if (has(a.evisa, natCode)) status = "e-visa";
  else if (has(a.arrival, natCode)) status = "on-arrival";

  const stayNote = c.region === "schengen" ? "Stay up to 90 days in any 180-day period across the Schengen area." : "Stay limits apply and are set by the immigration officer on entry.";
  const purposeNote = kind === "business" ? "Business meetings are usually covered, but paid work is not." : kind === "transit" ? "Transit passengers should check whether they will leave the airport." : "";

  const base: Record<Exclude<Status, "home">, Omit<Policy, "status">> = {
    "visa-free": {
      label: "No visa needed", tone: "good", needsApplication: false,
      headline: `${nat} passport holders can visit ${c.name} without a visa`,
      points: [stayNote, passport, "Carry the documents listed below — border officers can ask for them.", ...(purposeNote ? [purposeNote] : []),
        ...(c.region === "schengen" ? ["Some travellers may need ETIAS travel authorisation. Check the official EU source before you travel."] : [])],
    },
    eta: {
      label: "Travel authorisation", tone: "info", needsApplication: true,
      headline: `${nat} passport holders need an electronic travel authorisation for ${c.name}`,
      points: ["Apply online before you travel; most approvals arrive within a few days.", passport, "The authorisation is linked to your passport number.", "We can complete and submit the application for you."],
    },
    "e-visa": {
      label: "e-Visa", tone: "info", needsApplication: true,
      headline: `${nat} passport holders can apply for a ${c.name} e-visa online`,
      points: [`Processing usually takes ${dMin}–${dMax} days.`, passport, "You'll receive the e-visa by email — print a copy to carry with you.", "We prepare and submit the application for you."],
    },
    "on-arrival": {
      label: "Visa on arrival", tone: "info", needsApplication: false,
      headline: `${nat} passport holders can get a visa on arrival in ${c.name}`,
      points: ["A visa can be issued at the airport, but airlines may ask for proof before boarding.", passport, "Keep your return ticket and accommodation details ready.", "We can pre-arrange approval so check-in is smooth."],
    },
    "visa-required": {
      label: "Visa required", tone: "warn", needsApplication: true,
      headline: `${nat} passport holders need a visa for ${c.name}`,
      points: [`Apply at least ${dMax + 7} days before you travel. Processing usually takes ${dMin}–${dMax} days.`, passport, "We review your documents, then submit your application to the embassy.", ...(c.region === "schengen" ? ["Travel insurance with at least €30,000 cover is mandatory.", "Apply to the country where you'll spend the most nights."] : []), ...(purposeNote ? [purposeNote] : [])],
    },
  };
  return { status, ...base[status as Exclude<Status, "home">] };
}

export function documentsFor(c: Country, kind: VisaKind, p: Policy): string[] {
  const passport = "Passport valid for 6+ months";
  if (p.status === "visa-free" || p.status === "home") {
    return [passport, "Return or onward ticket", "Proof of accommodation", "Proof of funds for your stay"];
  }
  if (kind === "business") {
    return [passport, "Passport-size photograph", "Invitation letter from host company", "Employer or company letter", "Bank statement (last 3 months)", "Return flight ticket", ...(c.region === "schengen" ? ["Travel insurance (€30,000 cover)"] : [])];
  }
  if (kind === "transit") {
    return [passport, "Passport-size photograph", "Confirmed onward ticket", "Visa for final destination (if required)", "Proof of accommodation (if staying overnight)"];
  }
  return [passport, "Passport-size photograph", "Bank statement (last 3 months)", "Travel itinerary", "Hotel booking", "Return flight ticket", ...(c.region === "schengen" ? ["Travel insurance (€30,000 cover)"] : [])];
}
