/**
 * Office details are intentionally empty for now.
 * Add entries here and the footer + contact page will show them automatically.
 *
 * { country: "United Kingdom", address: "…", phone: "…" }
 */
export interface Office { country: string; address: string; phone?: string; email?: string }
export const HEAD_OFFICE: Office | null = null;
export const BRANCHES: Office[] = [];
