/**
 * Details for the legal notice (Impressum) and privacy policy.
 *
 * These are intentionally NOT filled in: a German legal notice normally requires a postal address
 * and a way to contact the provider quickly (e.g. an email address). Fill in the values you want
 * published, then run `pnpm check:release`. Nothing here is verified legal advice.
 */
export const legal: {
  providerName: string;
  address: { street: string; postalCode: string; city: string; country: string } | null;
  email: string | null;
  phone: string | null;
} = {
  providerName: 'Yassin Mechergui',
  address: null, // { street: 'Musterstraße 1', postalCode: '44135', city: 'Dortmund', country: 'Deutschland' }
  email: null,
  phone: null, // optional
};

export const legalMissing = (): string[] => {
  const missing: string[] = [];
  if (!legal.address) missing.push('legal.address');
  if (!legal.email) missing.push('legal.email');
  return missing;
};
