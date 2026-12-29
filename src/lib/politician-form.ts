import { citiesForState } from "./cities";
import { constituencyMatches, constituencyOptions, hasCouncil } from "./constituencies";
import { COUNTRIES } from "./countries";

export const REGISTRATION_STORAGE_KEY = "netamanch.politician-registration";
export const PREVIEW_OTP = "123456";

export type Locale = "en" | "hi";
export type Gender = "male" | "female" | "other";
export type PartyStatus = "current" | "former" | "independent";
export type YesNo = "yes" | "no";
export type Profession = "politics" | "business" | "social" | "agriculture" | "job" | "other";
export type ElectionType = "loksabha" | "vidhansabha" | "vidhanparishad" | "zila" | "nigam" | "parishad";
export type SeatCategory = "general" | "sc" | "st" | "obc" | "other";

export type RegistrationData = {
  firstName: string;
  middleName: string;
  lastName: string;
  gender: Gender | "";
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  address: string;
  state: string;
  district: string;
  pincode: string;
  country: string;
  mobile: string;
  mobileVerified: boolean;
  whatsapp: string;
  whatsappSame: boolean;
  whatsappVerified: boolean;
  email: string;
  emailVerified: boolean;
  partyStatus: PartyStatus | "";
  partyName: string;
  partyDesignation: string;
  designationOther: string;
  contested: YesNo | "";
  electionDetails: string;
  professions: Profession[];
  professionOther: string;
  contesting: YesNo | "";
  electionType: ElectionType | "";
  constituency: string;
  seatCategory: SeatCategory | "";
  pendingCase: YesNo | "";
  pendingCaseDetails: string;
  conviction: YesNo | "";
  convictionDetails: string;
  disqualified: YesNo | "";
  disqualificationDetails: string;
  declarationAccepted: boolean;
  declarationPlace: string;
};

export const emptyRegistration = (): RegistrationData => ({
  firstName: "",
  middleName: "",
  lastName: "",
  gender: "",
  dobDay: "",
  dobMonth: "",
  dobYear: "",
  address: "",
  state: "",
  district: "",
  pincode: "",
  country: "India",
  mobile: "",
  mobileVerified: false,
  whatsapp: "",
  whatsappSame: false,
  whatsappVerified: false,
  email: "",
  emailVerified: false,
  partyStatus: "",
  partyName: "",
  partyDesignation: "",
  designationOther: "",
  contested: "",
  electionDetails: "",
  professions: [],
  professionOther: "",
  contesting: "",
  electionType: "",
  constituency: "",
  seatCategory: "",
  pendingCase: "",
  pendingCaseDetails: "",
  conviction: "",
  convictionDetails: "",
  disqualified: "",
  disqualificationDetails: "",
  declarationAccepted: true,
  declarationPlace: "",
});

export function say(locale: Locale, en: string, hi: string) {
  return locale === "hi" ? hi : en;
}

export function personName(data: Pick<RegistrationData, "firstName" | "middleName" | "lastName">) {
  return [data.firstName, data.middleName, data.lastName]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(" ");
}

export function parseDob(data: Pick<RegistrationData, "dobDay" | "dobMonth" | "dobYear">): Date | null {
  const day = Number(data.dobDay);
  const month = Number(data.dobMonth);
  const year = Number(data.dobYear);
  if (!day || !month || String(data.dobYear).length !== 4) return null;
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

export function ageFromDob(date: Date, today = new Date()) {
  let age = today.getFullYear() - date.getFullYear();
  const month = today.getMonth() - date.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < date.getDate())) age -= 1;
  return age;
}

export function minimumAge(election: ElectionType | "") {
  if (election === "loksabha" || election === "vidhansabha") return 25;
  if (election === "vidhanparishad") return 30;
  if (election === "zila" || election === "nigam" || election === "parishad") return 21;
  return 18;
}

export function digits(value: string) {
  return value.replace(/\D/g, "");
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validMobile(value: string) {
  return /^[6-9]\d{9}$/.test(digits(value));
}

export type FieldErrors = Record<string, string>;

export function validateStep(step: 1 | 2 | 3, data: RegistrationData, locale: Locale): FieldErrors {
  const errors: FieldErrors = {};
  const t = (en: string, hi: string) => say(locale, en, hi);

  if (step === 1) {
    if (data.firstName.trim().length < 1) errors.firstName = t("Enter your first name.", "पहला नाम लिखें।");
    if (data.lastName.trim().length < 1) errors.lastName = t("Enter your last name.", "अंतिम नाम लिखें।");
    if (!data.gender) errors.gender = t("Select a gender.", "लिंग चुनें।");
    const dob = parseDob(data);
    if (!dob) errors.dob = t("Enter a real date of birth.", "सही जन्मतिथि लिखें।");
    else if (dob > new Date()) errors.dob = t("Date of birth cannot be in the future.", "जन्मतिथि भविष्य की नहीं हो सकती।");
    else if (ageFromDob(dob) < 18) errors.dob = t("You must be at least 18.", "आयु कम से कम 18 वर्ष होनी चाहिए।");
    if (data.address.trim().length < 5) errors.address = t("Enter house, street, and area.", "मकान, गली और इलाका लिखें।");
    if (!data.state) errors.state = t("Select a state.", "राज्य चुनें।");
    if (!citiesForState(data.state).includes(data.district)) errors.district = t("Select a city.", "शहर चुनें।");
    if (!/^[1-9]\d{5}$/.test(digits(data.pincode))) errors.pincode = t("Enter a 6-digit PIN code.", "6 अंकों का पिन कोड लिखें।");
    if (!COUNTRIES.some((country) => country.name === data.country)) errors.country = t("Select a country.", "देश चुनें।");
    if (!validMobile(data.mobile)) errors.mobile = t("Enter a 10-digit mobile number.", "10 अंकों का मोबाइल नंबर लिखें।");
    else if (!data.mobileVerified) errors.mobile = t("Verify the mobile number with the OTP.", "OTP से मोबाइल नंबर सत्यापित करें।");
    const whatsappNumber = digits(data.whatsappSame ? data.mobile : data.whatsapp);
    const whatsappSeparate = !data.whatsappSame && whatsappNumber !== digits(data.mobile);
    if (!validMobile(whatsappNumber)) {
      errors.whatsapp = t("Enter a 10-digit WhatsApp number.", "10 अंकों का व्हाट्सएप नंबर लिखें।");
    } else if (whatsappSeparate && !data.whatsappVerified) {
      errors.whatsapp = t("Verify the WhatsApp number with the OTP.", "OTP से व्हाट्सएप नंबर सत्यापित करें।");
    }
    if (!validEmail(data.email)) errors.email = t("Enter a valid email address.", "सही ईमेल लिखें।");
    else if (!data.emailVerified) errors.email = t("Verify the email with the OTP.", "OTP से ईमेल सत्यापित करें।");
  }

  if (step === 2) {
    if (!data.partyStatus) errors.partyStatus = t("Select your party affiliation.", "दल से जुड़ाव चुनें।");
    const partyOpen = data.partyStatus === "current" || data.partyStatus === "former";
    const designationReady =
      data.partyDesignation === "Other"
        ? data.designationOther.trim().length >= 2
        : data.partyDesignation.trim().length >= 2 && data.partyDesignation !== "Other";
    if (partyOpen) {
      if (data.partyName.trim().length < 2) errors.partyName = t("Select a party, or suggest a new one.", "दल चुनें, या नया नाम सुझाएँ।");
      if (!data.partyDesignation) errors.partyDesignation = t("Select your designation.", "अपना पद चुनें।");
      else if (data.partyDesignation === "Other" && data.designationOther.trim().length < 2) {
        errors.designationOther = t("Enter your designation.", "अपना पद लिखें।");
      }
    }
    const partyDone =
      data.partyStatus === "independent" || (partyOpen && data.partyName.trim().length >= 2 && designationReady);
    if (partyDone && !data.contested) errors.contested = t("Say whether you have contested before.", "बताएँ कि पहले चुनाव लड़ा है या नहीं।");
    if (partyDone && data.contested === "yes" && data.electionDetails.trim().length < 4) {
      errors.electionDetails = t("Add the election, year, and constituency.", "चुनाव, वर्ष और क्षेत्र लिखें।");
    }
    const contestedDone = data.contested === "no" || (data.contested === "yes" && data.electionDetails.trim().length >= 4);
    if (partyDone && contestedDone && !data.professions.length) {
      errors.professions = t("Select what you currently do.", "बताएँ कि वर्तमान में क्या करते हैं।");
    }
    if (partyDone && contestedDone && data.professions.includes("other") && data.professionOther.trim().length < 2) {
      errors.professionOther = t("Please specify.", "विवरण दें।");
    }
    const professionDone =
      data.professions.length > 0 && (!data.professions.includes("other") || data.professionOther.trim().length >= 2);
    if (partyDone && contestedDone && professionDone) {
      if (!data.contesting) errors.contesting = t("Say whether you want to contest an election.", "बताएँ कि चुनाव लड़ना चाहते हैं या नहीं।");
      if (data.contesting === "yes") {
        const allowed = data.electionType !== "vidhanparishad" || hasCouncil(data.state);
        if (!data.electionType || !allowed) {
          errors.electionType = t("Select the election you want to contest.", "जो चुनाव लड़ना चाहते हैं, उसे चुनें।");
        }
        const dob = parseDob(data);
        if (data.electionType && allowed && dob) {
          const min = minimumAge(data.electionType);
          const age = ageFromDob(dob);
          if (age < min) {
            errors.electionType = t(
              `You are ${age}. This election needs age ${min} or above.`,
              `आपकी आयु ${age} वर्ष है। इस चुनाव के लिए ${min} वर्ष या अधिक होनी चाहिए।`,
            );
          }
        }
        const seats =
          data.electionType && allowed ? constituencyOptions(data.state, data.district, data.electionType, locale) : [];
        if (data.electionType && allowed && !constituencyMatches(data.constituency, seats)) {
          errors.constituency = t("Select a constituency.", "क्षेत्र चुनें।");
        }
        if (data.constituency && !errors.constituency && !data.seatCategory) {
          errors.seatCategory = t("Select the seat category.", "वर्ग चुनें।");
        }
      }
    }
  }

  if (step === 3) {
    if (!data.pendingCase) errors.pendingCase = t("Answer the pending-case question.", "विचाराधीन मुकदमे का उत्तर दें।");
    if (data.pendingCase === "yes" && data.pendingCaseDetails.trim().length < 4) {
      errors.pendingCaseDetails = t("Provide the case details.", "मुकदमे का विवरण दें।");
    }
    if (!data.conviction) errors.conviction = t("Answer the conviction question.", "सजा या अपील का उत्तर दें।");
    if (data.conviction === "yes" && data.convictionDetails.trim().length < 4) {
      errors.convictionDetails = t("Provide the conviction or appeal details.", "सजा या अपील का विवरण दें।");
    }
    if (!data.disqualified) errors.disqualified = t("Answer the disqualification question.", "अयोग्यता का उत्तर दें।");
    if (data.disqualified === "yes" && data.disqualificationDetails.trim().length < 4) {
      errors.disqualificationDetails = t("Provide the disqualification details.", "अयोग्यता का विवरण दें।");
    }
    if (!data.declarationAccepted) errors.declaration = t("Accept the declaration to continue.", "आगे बढ़ने के लिए घोषणा स्वीकार करें।");
  }

  return errors;
}

export function firstErrorKey(errors: FieldErrors, order: string[]) {
  return order.find((key) => errors[key]) ?? Object.keys(errors)[0];
}

export const STEP1_FIELDS = [
  "firstName",
  "middleName",
  "lastName",
  "gender",
  "dob",
  "address",
  "state",
  "district",
  "pincode",
  "country",
  "mobile",
  "whatsapp",
  "email",
];
export const STEP2_FIELDS = [
  "partyStatus",
  "partyName",
  "partyDesignation",
  "designationOther",
  "contested",
  "electionDetails",
  "professions",
  "professionOther",
  "contesting",
  "electionType",
  "constituency",
  "seatCategory",
];
export const STEP3_FIELDS = [
  "pendingCase",
  "pendingCaseDetails",
  "conviction",
  "convictionDetails",
  "disqualified",
  "disqualificationDetails",
  "declaration",
];

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
] as const;
