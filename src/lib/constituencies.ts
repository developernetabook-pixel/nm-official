import type { ElectionType } from "./politician-form";
import roster from "./acRoster.json";

type Locale = "en" | "hi";

/** States that actually have a Vidhan Parishad. */
export const COUNCIL_STATES = new Set(['Andhra Pradesh', 'Bihar', 'Karnataka', 'Maharashtra', 'Telangana', 'Uttar Pradesh']);

export function hasCouncil(state: string) {
  return COUNCIL_STATES.has(state);
}

type RosterRow = [string, string, number, string, string, number, string];

const ROWS = roster as RosterRow[];

/** City names in the form that are not the district heading in the delimitation order. */
const DISTRICT_ALIAS: Record<string, string[]> = {
  Noida: ['Gautam Buddha Nagar'],
  'Greater Noida': ['Gautam Buddha Nagar'],
  Prayagraj: ['Allahabad'],
  Ayodhya: ['Faizabad'],
  Vrindavan: ['Mathura'],
  Bengaluru: ['Bangalore'],
  Gurugram: ['Gurgaon'],
  Mysuru: ['Mysore'],
  Mangaluru: ['Dakshina Kannada'],
  Hubballi: ['Dharwad'],
  Belagavi: ['Belgaum'],
  Kalaburagi: ['Gulbarga'],
  Ballari: ['Bellary'],
  Hosapete: ['Bellary'],
  Vijayapura: ['Bijapur'],
  Shivamogga: ['Shimoga'],
  Tumakuru: ['Tumkur'],
  Chikkamagaluru: ['Chickmagalur'],
  'Chhatrapati Sambhajinagar': ['Aurangabad'],
  Ahilyanagar: ['Ahmednagar'],
  Dharashiv: ['Osmanabad'],
  Mumbai: ['Mumbai City', 'Mumbai Suburban'],
  'Navi Mumbai': ['Thane'],
  'Pimpri-Chinchwad': ['Pune'],
  'Vasai-Virar': ['Thane'],
  Dombivli: ['Thane'],
  Ulhasnagar: ['Thane'],
  Kochi: ['Ernakulam'],
  Mohali: ['Rupnagar'],
  Zirakpur: ['Rupnagar'],
  Narmadapuram: ['Hoshangabad'],
  Itarsi: ['Hoshangabad'],
  'Bihar Sharif': ['Nalanda'],
  Chhapra: ['Saran'],
  Arrah: ['Bhojpur'],
  Medininagar: ['Palamau'],
  'Jhumri Telaiya': ['Kodarma'],
  Chakradharpur: ['(West) Singhbhum'],
  Chirkunda: ['Dhanbad'],
  Phusro: ['Bokaro'],
  Saraikela: ['(East) Singhbhum'],
  Amaravati: ['Guntur'],
  Palakollu: ['West Godavari'],
  Tadipatri: ['Anantapur'],
  Rajamahendravaram: ['East Godavari'],
  Mangaldoi: ['Darrang'],
  Pathsala: ['Barpeta'],
  Guruvayur: ['Thrissur'],
  Kattappana: ['Idukki'],
  Payyanur: ['Kannur'],
  Baddi: ['Solan'],
  Parwanoo: ['Solan'],
  Bhiwadi: ['Alwar'],
  Neemrana: ['Alwar'],
  Balotra: ['Barmer'],
  Kodaikanal: ['Dindigul'],
  Rameswaram: ['Ramanathapuram'],
  Barrackpore: ['North 24 Parganas'],
  Chinsurah: ['Hooghly'],
  Midnapore: ['Paschim Medinipur'],
  Paradip: ['Jagatsinghpur'],
  Vapi: ['Valsad'],
  Veraval: ['Junagadh'],
  Rajpipla: ['Narmada'],
  'Dalli-Rajhara': ['Durg'],
  Yadadri: ['Nalgonda'],
  Peddapalli: ['Karimnagar'],
  Vikarabad: ['Rangareddi'],
  Shravasti: ['Shrawasti'],
  Kailashahar: ['North Tripura'],
  Udaipur: ['South Tripura'],
  'Sri Ganganagar': ['Ganganagar'],
  Imphal: ['Manipur Central'],
  Shillong: ['East Khasi Hills'],
  Tura: ['West Garo Hills'],
  Williamnagar: ['East Garo Hills'],
  Sivasagar: ['Sibsagar'],
  Aalo: ['West Siang'],
  Ziro: ['Lower Subansiri'],
  Yingkiong: ['East Siang'],
  Hawai: ['Lohit'],
  Naharlagun: ['Papum Pare'],
  Mehsana: ['Mahesana'],
  Ferozepur: ['Firozpur'],
  Kendujhar: ['Keonjhar'],
  Khordha: ['Khurda'],
  Pakur: ['Pakaur'],
  'Charkhi Dadri': ['Bhiwani'],
  Sukma: ['Dakshin Bastar (Dantewada)'],
  Surajpur: ['Surguja'],
  Gaurela: ['Bilaspur'],
  Keylong: ['Lahul and Spiti'],
  'Reckong Peo': ['Kinnaur'],
  Mangan: ['North'],
  Pakyong: ['East'],
  Sindhudurg: ['Ratnagiri'],
};

function norm(value: string) {
  return value.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
}

function compact(value: string) {
  return norm(value).replace(/oo/g, 'u').replace(/ee/g, 'i').replace(/\s+/g, '');
}

function editDistance(a: string, b: string) {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = i;
    for (let j = 1; j <= b.length; j += 1) {
      const next = a[i - 1] === b[j - 1] ? row[j - 1] : Math.min(row[j - 1], row[j], previous) + 1;
      row[j - 1] = previous;
      previous = next;
    }
    row[b.length] = previous;
  }
  return row[b.length];
}

function samePlace(a: string, b: string) {
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.length >= 5 && b.startsWith(a) && b.length - a.length <= 14) return true;
  if (a.length >= 6 && b.includes(a)) return true;
  if (b.length >= 6 && a.includes(b)) return true;
  return a.length >= 6 && b.length >= 6 && Math.abs(a.length - b.length) <= 1 && editDistance(a, b) === 1;
}

function seatLabel(number: number, name: string, reserved: string) {
  const tag = reserved && reserved !== 'GEN' ? ` (${reserved})` : '';
  return number > 0 ? `${number} · ${name}${tag}` : `${name}${tag}`;
}

function seatHindi(number: number, name: string, reserved: string) {
  return seatLabel(number, name, reserved);
}

function rowsFor(state: string, city: string) {
  const pool = ROWS.filter((row) => row[0] === state);
  if (!pool.length) return [];
  if (state === 'Delhi') return pool;

  const districts = [...new Set(pool.map((row) => row[1]).filter(Boolean))];
  const cityKey = compact(city);
  const wanted = new Set<string>();

  for (const alias of DISTRICT_ALIAS[city] ?? []) {
    const aliasKey = compact(alias);
    for (const district of districts) {
      if (samePlace(aliasKey, compact(district)) || compact(district) === aliasKey) wanted.add(district);
    }
  }

  for (const district of districts) {
    if (samePlace(cityKey, compact(district))) wanted.add(district);
  }

  if (!wanted.size) {
    for (const row of pool) {
      if (row[1] && samePlace(cityKey, compact(row[3]))) wanted.add(row[1]);
    }
  }

  if (wanted.size > 1) {
    const exactKeys = new Set([cityKey, ...(DISTRICT_ALIAS[city] ?? []).map(compact)]);
    const exact = [...wanted].filter((district) => exactKeys.has(compact(district)));
    if (exact.length) exact.forEach((district) => wanted.add(district));
    if (exact.length) [...wanted].forEach((district) => { if (!exact.includes(district)) wanted.delete(district); });
    const nagar = [...wanted].filter((district) => /nagar$|city$/.test(compact(district)));
    const outer = [...wanted].filter((district) => /dehat|rural/.test(compact(district)));
    if (nagar.length && outer.length) outer.forEach((district) => wanted.delete(district));
  }

  if (wanted.size) return pool.filter((row) => wanted.has(row[1]));

  const hint = compact((DISTRICT_ALIAS[city] ?? [])[0] ?? '');
  if (hint) {
    const hinted = pool.filter((row) => compact(row[3]).includes(hint) || compact(row[6]).includes(hint));
    if (hinted.length) {
      const pcs = new Set(hinted.map((row) => row[5]));
      return pool.filter((row) => pcs.has(row[5]));
    }
  }

  const byPc = pool.filter((row) => samePlace(cityKey, compact(row[6])) || samePlace(cityKey, compact(row[3])));
  if (byPc.length) {
    const pcs = new Set(byPc.map((row) => row[5]));
    return pool.filter((row) => pcs.has(row[5]));
  }

  return pool;
}

const COUNCIL: { en: string; hi: string }[] = [
  { en: 'Graduates', hi: 'स्नातक' },
  { en: 'Teachers', hi: 'शिक्षक' },
  { en: 'Local Authorities', hi: 'स्थानीय निकाय' },
  { en: 'Legislative Assembly', hi: 'विधानसभा सदस्य' },
  { en: 'Nominated', hi: 'मनोनीत' },
];

const NIGAM_WARDS: Record<string, number> = {
  Mumbai: 227,
  Delhi: 250,
  'New Delhi': 250,
  Kolkata: 144,
  Chennai: 200,
  Hyderabad: 150,
  Ahmedabad: 192,
  Bengaluru: 198,
  Pune: 162,
  Lucknow: 110,
  Jaipur: 150,
  Kanpur: 110,
  Nagpur: 151,
  Surat: 120,
  Indore: 85,
};

function wards(city: string, count: number, bodyEn: string, bodyHi: string, locale: Locale) {
  return Array.from({ length: count }, (_, index) => {
    const n = String(index + 1);
    const en = `${n} · ${city} ${bodyEn} Ward`;
    return { value: en, label: en, search: en };
  });
}

export function constituencyOptions(state: string, city: string, election: ElectionType, locale: Locale) {
  if (!state || !city) return [];

  if (election === 'zila') {
    return Array.from({ length: 20 }, (_, index) => {
      const n = String(index + 1);
      const en = `${n} · ${city} District Council`;
      return { value: en, label: en, search: en };
    });
  }
  if (election === 'nigam') {
    return wards(city, NIGAM_WARDS[city] ?? 60, 'Municipal Corporation', 'नगर निगम', locale);
  }
  if (election === 'parishad') {
    return wards(city, 30, 'Municipal Council', 'नगर परिषद', locale);
  }
  if (election === 'vidhanparishad') {
    if (!hasCouncil(state)) return [];
    return COUNCIL.map((item) => ({
      value: item.en,
      label: locale === 'hi' ? item.hi : item.en,
      search: `${item.en} ${item.hi}`,
    }));
  }

  const rows = rowsFor(state, city).filter((row) => row[2] > 0 || election === 'loksabha');
  const options: { value: string; label: string; search: string }[] = [];
  const seen = new Set<string>();
  const push = (en: string, hi: string) => {
    if (seen.has(en)) return;
    seen.add(en);
    options.push({ value: en, label: locale === 'hi' ? hi : en, search: `${en} ${hi}` });
  };

  if (election === 'loksabha') {
    const pcs = new Map<number, string>();
    for (const row of rows) pcs.set(row[5], row[6]);
    for (const [number, name] of [...pcs.entries()].sort((a, b) => a[0] - b[0])) {
      push(seatLabel(number, name, 'GEN'), seatHindi(number, name, 'GEN'));
    }
  }

  for (const row of [...rows].sort((a, b) => a[2] - b[2])) {
    if (row[2] <= 0) {
      push(seatLabel(row[5], row[6], row[4]), seatHindi(row[5], row[6], row[4]));
      continue;
    }
    push(seatLabel(row[2], row[3], row[4]), seatHindi(row[2], row[3], row[4]));
  }

  return options;
}

/** A saved ward or seat still counts after the label language changes. */
export function constituencyMatches(stored: string, seats: { value: string; label: string }[]) {
  const value = stored.trim();
  if (!value) return false;
  if (seats.some((seat) => seat.value === value || seat.label === value)) return true;
  const number = value.match(/^(\d+)\s*·/)?.[1];
  if (!number) return false;
  const hits = seats.filter((seat) => seat.value.startsWith(`${number} ·`) || seat.label.startsWith(`${number} ·`));
  return hits.length === 1;
}
