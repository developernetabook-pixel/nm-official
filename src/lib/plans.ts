export type PlanId = "silver" | "gold" | "platinum" | "elite";

export type PlanTerm = "quarter" | "half" | "year";

export const PLAN_TERMS: { id: PlanTerm; en: string; hi: string }[] = [
  { id: "quarter", en: "3 months", hi: "3 महीने" },
  { id: "half", en: "6 months", hi: "6 महीने" },
  { id: "year", en: "1 year", hi: "1 साल" },
];

export const PLAN_PRICES: Record<
  Exclude<PlanId, "elite">,
  Record<PlanTerm, { was: number; now: number }>
> = {
  silver: {
    quarter: { was: 4500, now: 3000 },
    half: { was: 7500, now: 5000 },
    year: { was: 12000, now: 8000 },
  },
  gold: {
    quarter: { was: 12000, now: 8000 },
    half: { was: 21000, now: 14000 },
    year: { was: 36000, now: 24000 },
  },
  platinum: {
    quarter: { was: 30000, now: 20000 },
    half: { was: 54000, now: 36000 },
    year: { was: 90000, now: 60000 },
  },
};

export function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function discountPercent(was: number, now: number) {
  if (was <= 0 || now >= was) return 0;
  return Math.round(((was - now) / was) * 100);
}

export type PlanCell = {
  on: boolean;
  note?: { en: string; hi: string };
};

export type PlanFeature = {
  en: string;
  hi: string;
  silver: PlanCell;
  gold: PlanCell;
  platinum: PlanCell;
  elite: PlanCell;
};

const yes: PlanCell = { on: true };
const no: PlanCell = { on: false };

export const PLAN_FEATURES: PlanFeature[] = [
  { en: "Registration", hi: "रजिस्ट्रेशन", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Basic profile", hi: "बेसिक प्रोफ़ाइल", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Posts", hi: "पोस्ट", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Follower count", hi: "फ़ॉलोअर संख्या", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Enroll for an election", hi: "चुनाव में नाम लिखवाना", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Survey results", hi: "सर्वे के नतीजे", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Basic visibility", hi: "बेसिक दृश्यता", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Enhanced visibility", hi: "बढ़ी हुई दृश्यता", silver: no, gold: yes, platinum: yes, elite: yes },
  { en: "Priority visibility", hi: "प्राथमिक दृश्यता", silver: no, gold: no, platinum: yes, elite: yes },
  { en: "Highest visibility", hi: "सबसे ऊँची दृश्यता", silver: no, gold: no, platinum: no, elite: yes },
  {
    en: "Higher visibility to political parties searching for a candidate",
    hi: "उम्मीदवार ढूँढ रही राजनीतिक पार्टियों तक ऊँची दृश्यता",
    silver: no,
    gold: no,
    platinum: yes,
    elite: yes,
  },
  { en: "24-hour support", hi: "24 घंटे की सहायता", silver: yes, gold: yes, platinum: yes, elite: yes },
  { en: "Priority support, with a KAM", hi: "प्राथमिक सहायता, KAM के साथ", silver: no, gold: yes, platinum: yes, elite: yes },
  { en: "Basic analytics", hi: "बेसिक एनालिटिक्स", silver: no, gold: yes, platinum: yes, elite: yes },
  { en: "Advanced analytics", hi: "एडवांस एनालिटिक्स", silver: no, gold: no, platinum: yes, elite: yes },
  { en: "Live session", hi: "लाइव सेशन", silver: no, gold: yes, platinum: yes, elite: yes },
  { en: "Add a manifesto", hi: "घोषणापत्र जोड़ना", silver: no, gold: yes, platinum: yes, elite: yes },
  { en: "Edit the manifesto", hi: "घोषणापत्र संपादित करना", silver: no, gold: no, platinum: yes, elite: yes },
  { en: "Social media link", hi: "सोशल मीडिया लिंक", silver: no, gold: yes, platinum: yes, elite: yes },
  { en: "Social media management", hi: "सोशल मीडिया प्रबंधन", silver: no, gold: yes, platinum: yes, elite: yes },
  { en: "Neta Studio", hi: "नेता स्टूडियो", silver: no, gold: no, platinum: yes, elite: yes },
  { en: "Notify voters in your area", hi: "अपने इलाके के वोटरों को सूचना", silver: no, gold: no, platinum: yes, elite: yes },
  { en: "Team access", hi: "टीम एक्सेस", silver: no, gold: no, platinum: yes, elite: yes },
  {
    en: "Media group for statements and press notes",
    hi: "बयान और प्रेस नोट के लिए मीडिया समूह",
    silver: no,
    gold: no,
    platinum: yes,
    elite: yes,
  },
];

export const PLANS: {
  id: PlanId;
  en: string;
  hi: string;
  lineEn: string;
  lineHi: string;
  ctaEn: string;
  ctaHi: string;
}[] = [
  {
    id: "silver",
    en: "Silver",
    hi: "सिल्वर",
    lineEn: "Be found, post your work, and enroll for an election.",
    lineHi: "दिखें, अपना काम पोस्ट करें, और चुनाव में नाम लिखवाएँ।",
    ctaEn: "Choose Silver",
    ctaHi: "सिल्वर चुनें",
  },
  {
    id: "gold",
    en: "Gold",
    hi: "गोल्ड",
    lineEn: "A louder profile, a live session, and your manifesto.",
    lineHi: "ऊँची प्रोफ़ाइल, लाइव सेशन, और आपका घोषणापत्र।",
    ctaEn: "Choose Gold",
    ctaHi: "गोल्ड चुनें",
  },
  {
    id: "platinum",
    en: "Platinum",
    hi: "प्लैटिनम",
    lineEn: "Neta Studio, your team, and updates to voters in your area.",
    lineHi: "नेता स्टूडियो, आपकी टीम, और इलाके के वोटरों तक सूचना।",
    ctaEn: "Choose Platinum",
    ctaHi: "प्लैटिनम चुनें",
  },
  {
    id: "elite",
    en: "Elite",
    hi: "एलीट",
    lineEn: "Not for sale. The Neta Manch team gives it to politicians they select.",
    lineHi: "यह बिकाऊ नहीं है। नेता मंच की टीम इसे चुने हुए नेताओं को देती है।",
    ctaEn: "Learn More",
    ctaHi: "और जानें",
  },
];
