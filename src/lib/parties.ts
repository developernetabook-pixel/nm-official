import partyNames from "./party-names.json";

export type Party = { name: string; short: string };

export const PARTIES = partyNames as Party[];

export function partyOptions() {
  return PARTIES.map((party) => ({
    value: party.name,
    label: `${party.name} (${party.short})`,
    search: `${party.name} ${party.short}`,
  }));
}

export function suggestParty(query: string) {
  const name = query.trim().replace(/\s+/g, " ");
  if (name.length < 2) return null;
  const q = name.toLowerCase();
  const known = PARTIES.some(
    (party) => party.name.toLowerCase() === q || party.short.toLowerCase() === q,
  );
  if (known) return null;
  const label = `+ Suggest to Add : ${name}`;
  return { value: label, label };
}
