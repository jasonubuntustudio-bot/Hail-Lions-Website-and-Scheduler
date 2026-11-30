import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PHONE = "(281) 994-8889";
export const PHONE_TEL = "+12819948889";
export const BUSINESS_NAME = "Hail Lions";
export const TAGLINE = "The Kings of Dent Repair";

/** Primary owner */
export const OWNER_1_NAME = "Jason Huddleston";
export const OWNER_1_TITLE = "CEO / Co-Owner";

/** Co-owner */
export const OWNER_2_NAME = "Derrick Fraser";
export const OWNER_2_TITLE = "Co-Owner";
export const OWNER_2_PHONE = "(346) 216-6384";
export const OWNER_2_PHONE_TEL = "+13462166384";
