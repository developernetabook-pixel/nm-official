"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { citiesForState } from "@/lib/cities";
import { constituencyOptions, hasCouncil } from "@/lib/constituencies";
import { COUNTRIES } from "@/lib/countries";
import { partyOptions, suggestParty } from "@/lib/parties";
import {
  INDIAN_STATES,
  PREVIEW_OTP,
  REGISTRATION_STORAGE_KEY,
  STEP1_FIELDS,
  STEP2_FIELDS,
  STEP3_FIELDS,
  digits,
  emptyRegistration,
  firstErrorKey,
  personName,
  say,
  validateStep,
  validEmail,
  validMobile,
  type ElectionType,
  type Locale,
  type Profession,
  type RegistrationData,
  type SeatCategory,
} from "@/lib/politician-form";

const DESIGNATIONS = [
  "Member of Parliament",
  "Member of Parliament (Rajya Sabha)",
  "Union Minister",
  "Chief Minister",
  "State Minister",
  "MLA",
  "MLC",
  "Mayor",
  "Municipal Councillor",
  "Zila Parishad Member",
  "Sarpanch",
  "Panchayat Member",
  "Party President",
  "Party Office Bearer",
  "Party Worker",
  "Political Aspirant",
  "Policy / Campaign Staff",
  "Other",
];

const ELECTIONS: { id: ElectionType; en: string; hi: string }[] = [
  { id: "loksabha", en: "Parliament", hi: "लोकसभा" },
  { id: "vidhansabha", en: "Legislative Assembly", hi: "विधानसभा" },
  { id: "vidhanparishad", en: "Legislative Council", hi: "विधान परिषद" },
  { id: "zila", en: "District Council", hi: "जिला पंचायत" },
  { id: "nigam", en: "Municipal Corporation", hi: "नगर निगम" },
  { id: "parishad", en: "Municipal Council", hi: "नगर परिषद" },
];

const PROFESSIONS: { id: Profession; en: string; hi: string }[] = [
  { id: "politics", en: "Politics", hi: "राजनीति" },
  { id: "business", en: "Business", hi: "व्यवसाय" },
  { id: "social", en: "Social work", hi: "सामाजिक कार्य" },
  { id: "agriculture", en: "Agriculture", hi: "कृषि" },
  { id: "job", en: "Job", hi: "नौकरी" },
  { id: "other", en: "Other", hi: "अन्य" },
];

const fieldClass =
  "h-12 w-full rounded-xl border border-[#d7dee8] bg-white px-4 text-sm text-[#142033] outline-none focus:border-[#1f6feb]";

export function PoliticianRegisterForm() {
  const router = useRouter();
  const [locale, setLocale] = useState<Locale>("en");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [data, setData] = useState<RegistrationData>(emptyRegistration);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [partyQuery, setPartyQuery] = useState("");
  const [otp, setOtp] = useState({ mobile: "", whatsapp: "", email: "" });
  const [otpSent, setOtpSent] = useState({ mobile: false, whatsapp: false, email: false });
  const t = (en: string, hi: string) => say(locale, en, hi);

  useEffect(() => {
    const raw = window.localStorage.getItem(REGISTRATION_STORAGE_KEY);
    if (!raw) return;
    try {
      setData({ ...emptyRegistration(), ...(JSON.parse(raw) as Partial<RegistrationData>) });
    } catch {
      // Ignore a damaged draft.
    }
  }, []);

  const patch = (partial: Partial<RegistrationData>) => {
    setData((current) => {
      const next = { ...current, ...partial };
      window.localStorage.setItem(REGISTRATION_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  const cities = citiesForState(data.state);
  const parties = useMemo(() => {
    const options = partyOptions();
    const needle = partyQuery.trim().toLowerCase();
    const filtered = needle
      ? options.filter((item) => item.search.toLowerCase().includes(needle))
      : options.slice(0, 12);
    const suggestion = suggestParty(partyQuery);
    return suggestion ? [...filtered, suggestion] : filtered;
  }, [partyQuery]);
  const seats =
    data.electionType && data.state && data.district
      ? constituencyOptions(data.state, data.district, data.electionType, locale)
      : [];

  const sendOtp = (kind: "mobile" | "whatsapp" | "email") => {
    if (kind === "email" && !validEmail(data.email)) {
      setErrors((current) => ({ ...current, email: t("Enter a valid email address.", "सही ईमेल लिखें।") }));
      return;
    }
    if (kind !== "email") {
      const value = kind === "mobile" ? data.mobile : data.whatsapp;
      if (!validMobile(value)) {
        setErrors((current) => ({
          ...current,
          [kind]: t("Enter a 10-digit number.", "10 अंकों का नंबर लिखें।"),
        }));
        return;
      }
    }
    setOtpSent((current) => ({ ...current, [kind]: true }));
  };

  const verifyOtp = (kind: "mobile" | "whatsapp" | "email") => {
    if (otp[kind] !== PREVIEW_OTP) {
      setErrors((current) => ({
        ...current,
        [kind]: t("Enter the preview OTP 123456.", "प्रीव्यू OTP 123456 लिखें।"),
      }));
      return;
    }
    if (kind === "mobile") patch({ mobileVerified: true, whatsappVerified: data.whatsappSame ? true : data.whatsappVerified });
    if (kind === "whatsapp") patch({ whatsappVerified: true });
    if (kind === "email") patch({ emailVerified: true });
    setErrors((current) => ({ ...current, [kind]: "" }));
  };

  const go = (next: 1 | 2 | 3) => {
    if (next > step) {
      const found = validateStep(step, data, locale);
      setErrors(found);
      if (firstErrorKey(found, step === 1 ? STEP1_FIELDS : STEP2_FIELDS)) return;
    }
    setErrors({});
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const finish = () => {
    const found = validateStep(3, data, locale);
    setErrors(found);
    if (firstErrorKey(found, STEP3_FIELDS)) return;
    window.localStorage.setItem(REGISTRATION_STORAGE_KEY, JSON.stringify(data));
    router.push("/politicians/registered");
  };

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.78fr_1.22fr]">
      <aside className="rounded-[1.8rem] bg-[#0b1f3a] p-8 text-white">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-semibold tracking-[0.16em] text-[#f0c14b] uppercase">
            {t("Politician sign up", "नेता साइन अप")}
          </p>
          <button
            type="button"
            onClick={() => setLocale((current) => (current === "en" ? "hi" : "en"))}
            className="rounded-full border border-white/20 px-3 py-1 text-xs font-semibold"
          >
            {locale === "en" ? "हिंदी" : "EN"}
          </button>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          {t("Create your public profile", "अपनी सार्वजनिक प्रोफ़ाइल बनाएँ")}
        </h1>
        <p className="mt-3 text-sm leading-6 text-white/75">
          {t(
            "The same three-step registration used in the Neta Manch app.",
            "नेता मंच ऐप वाला वही तीन चरणों का पंजीकरण।",
          )}
        </p>
        <ol className="mt-8 grid gap-3">
          {[
            [1, t("Personal details", "व्यक्तिगत विवरण")],
            [2, t("Political work", "राजनीतिक काम")],
            [3, t("Declaration", "घोषणा")],
          ].map(([id, label]) => (
            <li
              key={String(id)}
              className={`rounded-2xl border px-4 py-3 ${
                step === id ? "border-[#f0c14b] bg-white/10" : "border-white/10 bg-white/5"
              }`}
            >
              <p className="text-xs font-semibold text-[#f0c14b]">0{id}</p>
              <p className="mt-1 font-semibold">{label}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-sm text-white/70">
          {t("Already registered?", "पहले से पंजीकृत हैं?")}{" "}
          <Link href="/login" className="font-semibold text-[#f0c14b]">
            {t("Login", "लॉगिन")}
          </Link>
        </p>
      </aside>

      <form
        className="rounded-[1.8rem] border border-[#e4ebf3] bg-white p-6 shadow-[0_24px_60px_rgba(20,32,51,0.08)] md:p-8"
        onSubmit={(event) => event.preventDefault()}
      >
        {step === 1 ? (
          <div className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Field label={t("First name", "पहला नाम")} error={errors.firstName}>
                <input className={fieldClass} value={data.firstName} onChange={(e) => patch({ firstName: e.target.value })} />
              </Field>
              <Field label={t("Middle name", "मध्य नाम")}>
                <input className={fieldClass} value={data.middleName} onChange={(e) => patch({ middleName: e.target.value })} />
              </Field>
              <Field label={t("Last name", "अंतिम नाम")} error={errors.lastName}>
                <input className={fieldClass} value={data.lastName} onChange={(e) => patch({ lastName: e.target.value })} />
              </Field>
            </div>
            <Field label={t("Gender", "लिंग")} error={errors.gender}>
              <Choice
                value={data.gender}
                options={[
                  ["male", t("Male", "पुरुष")],
                  ["female", t("Female", "महिला")],
                  ["other", t("Other", "अन्य")],
                ]}
                onChange={(gender) => patch({ gender: gender as RegistrationData["gender"] })}
              />
            </Field>
            <Field label={t("Date of birth", "जन्मतिथि")} error={errors.dob}>
              <div className="grid grid-cols-3 gap-3">
                <input className={fieldClass} placeholder="DD" value={data.dobDay} onChange={(e) => patch({ dobDay: digits(e.target.value).slice(0, 2) })} />
                <input className={fieldClass} placeholder="MM" value={data.dobMonth} onChange={(e) => patch({ dobMonth: digits(e.target.value).slice(0, 2) })} />
                <input className={fieldClass} placeholder="YYYY" value={data.dobYear} onChange={(e) => patch({ dobYear: digits(e.target.value).slice(0, 4) })} />
              </div>
            </Field>
            <Field label={t("Address", "पता")} error={errors.address}>
              <input className={fieldClass} value={data.address} onChange={(e) => patch({ address: e.target.value })} />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t("State", "राज्य")} error={errors.state}>
                <select className={fieldClass} value={data.state} onChange={(e) => patch({ state: e.target.value, district: "", constituency: "" })}>
                  <option value="">{t("Select state", "राज्य चुनें")}</option>
                  {INDIAN_STATES.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </Field>
              <Field label={t("City", "शहर")} error={errors.district}>
                <select className={fieldClass} value={data.district} onChange={(e) => patch({ district: e.target.value, constituency: "" })}>
                  <option value="">{t("Select city", "शहर चुनें")}</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </Field>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label={t("PIN code", "पिन कोड")} error={errors.pincode}>
                <input className={fieldClass} value={data.pincode} onChange={(e) => patch({ pincode: digits(e.target.value).slice(0, 6) })} />
              </Field>
              <Field label={t("Country", "देश")} error={errors.country}>
                <select className={fieldClass} value={data.country} onChange={(e) => patch({ country: e.target.value })}>
                  {COUNTRIES.map((country) => (
                    <option key={country.code} value={country.name}>{country.name}</option>
                  ))}
                </select>
              </Field>
            </div>
            <OtpField
              label={t("Mobile", "मोबाइल")}
              value={data.mobile}
              verified={data.mobileVerified}
              sent={otpSent.mobile}
              otp={otp.mobile}
              error={errors.mobile}
              onValue={(mobile) => patch({ mobile: digits(mobile).slice(0, 10), mobileVerified: false })}
              onSend={() => sendOtp("mobile")}
              onOtp={(value) => setOtp((current) => ({ ...current, mobile: digits(value).slice(0, 6) }))}
              onVerify={() => verifyOtp("mobile")}
              sendLabel={t("Send OTP", "OTP भेजें")}
              verifyLabel={t("Verify", "सत्यापित करें")}
            />
            <label className="flex items-center gap-2 text-sm text-[#314155]">
              <input
                type="checkbox"
                checked={data.whatsappSame}
                onChange={(e) =>
                  patch({
                    whatsappSame: e.target.checked,
                    whatsapp: e.target.checked ? data.mobile : data.whatsapp,
                    whatsappVerified: e.target.checked ? data.mobileVerified : false,
                  })
                }
              />
              {t("WhatsApp number is the same as mobile", "व्हाट्सएप नंबर मोबाइल जैसा ही है")}
            </label>
            {!data.whatsappSame ? (
              <OtpField
                label="WhatsApp"
                value={data.whatsapp}
                verified={data.whatsappVerified}
                sent={otpSent.whatsapp}
                otp={otp.whatsapp}
                error={errors.whatsapp}
                onValue={(whatsapp) => patch({ whatsapp: digits(whatsapp).slice(0, 10), whatsappVerified: false })}
                onSend={() => sendOtp("whatsapp")}
                onOtp={(value) => setOtp((current) => ({ ...current, whatsapp: digits(value).slice(0, 6) }))}
                onVerify={() => verifyOtp("whatsapp")}
                sendLabel={t("Send OTP", "OTP भेजें")}
                verifyLabel={t("Verify", "सत्यापित करें")}
              />
            ) : errors.whatsapp ? (
              <p className="text-sm text-[#c2410c]">{errors.whatsapp}</p>
            ) : null}
            <OtpField
              label={t("Email", "ईमेल")}
              value={data.email}
              verified={data.emailVerified}
              sent={otpSent.email}
              otp={otp.email}
              error={errors.email}
              onValue={(email) => patch({ email, emailVerified: false })}
              onSend={() => sendOtp("email")}
              onOtp={(value) => setOtp((current) => ({ ...current, email: digits(value).slice(0, 6) }))}
              onVerify={() => verifyOtp("email")}
              sendLabel={t("Send OTP", "OTP भेजें")}
              verifyLabel={t("Verify", "सत्यापित करें")}
              type="email"
            />
            <p className="text-xs text-[#5b6b7c]">{t("Preview OTP is 123456.", "प्रीव्यू OTP 123456 है।")}</p>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-4">
            <Field label={t("Party affiliation", "दल से जुड़ाव")} error={errors.partyStatus}>
              <Choice
                value={data.partyStatus}
                options={[
                  ["current", t("Current member", "वर्तमान सदस्य")],
                  ["former", t("Former member", "पूर्व सदस्य")],
                  ["independent", t("Independent", "निर्दलीय")],
                ]}
                onChange={(partyStatus) => patch({ partyStatus: partyStatus as RegistrationData["partyStatus"] })}
              />
            </Field>
            {data.partyStatus === "current" || data.partyStatus === "former" ? (
              <>
                <Field label={t("Party", "दल")} error={errors.partyName}>
                  <input
                    className={fieldClass}
                    value={partyQuery || data.partyName}
                    onChange={(e) => {
                      setPartyQuery(e.target.value);
                      patch({ partyName: e.target.value });
                    }}
                    placeholder={t("Search a party", "दल खोजें")}
                  />
                  <div className="mt-2 grid max-h-40 gap-1 overflow-auto">
                    {parties.map((party) => (
                      <button
                        key={party.value}
                        type="button"
                        onClick={() => {
                          patch({ partyName: party.value });
                          setPartyQuery(party.label);
                        }}
                        className="rounded-xl px-3 py-2 text-left text-sm hover:bg-[#f7f9fc]"
                      >
                        {party.label}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label={t("Designation", "पद")} error={errors.partyDesignation}>
                  <select className={fieldClass} value={data.partyDesignation} onChange={(e) => patch({ partyDesignation: e.target.value })}>
                    <option value="">{t("Select designation", "पद चुनें")}</option>
                    {DESIGNATIONS.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                {data.partyDesignation === "Other" ? (
                  <Field label={t("Your designation", "आपका पद")} error={errors.designationOther}>
                    <input className={fieldClass} value={data.designationOther} onChange={(e) => patch({ designationOther: e.target.value })} />
                  </Field>
                ) : null}
              </>
            ) : null}
            <Field label={t("Have you contested before?", "क्या पहले चुनाव लड़ा है?")} error={errors.contested}>
              <Choice
                value={data.contested}
                options={[
                  ["no", t("No", "नहीं")],
                  ["yes", t("Yes", "हाँ")],
                ]}
                onChange={(contested) => patch({ contested: contested as RegistrationData["contested"] })}
              />
            </Field>
            {data.contested === "yes" ? (
              <Field label={t("Election details", "चुनाव विवरण")} error={errors.electionDetails}>
                <input className={fieldClass} value={data.electionDetails} onChange={(e) => patch({ electionDetails: e.target.value })} />
              </Field>
            ) : null}
            <Field label={t("What do you currently do?", "वर्तमान में क्या करते हैं?")} error={errors.professions}>
              <div className="flex flex-wrap gap-2">
                {PROFESSIONS.map((item) => {
                  const selected = data.professions.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        patch({
                          professions: selected
                            ? data.professions.filter((value) => value !== item.id)
                            : [...data.professions, item.id],
                        })
                      }
                      className={`rounded-full border px-3 py-2 text-sm font-semibold ${
                        selected ? "border-[#1f6feb] bg-[#eaf2ff] text-[#1f6feb]" : "border-[#d7dee8] text-[#314155]"
                      }`}
                    >
                      {t(item.en, item.hi)}
                    </button>
                  );
                })}
              </div>
            </Field>
            {data.professions.includes("other") ? (
              <Field label={t("Please specify", "विवरण दें")} error={errors.professionOther}>
                <input className={fieldClass} value={data.professionOther} onChange={(e) => patch({ professionOther: e.target.value })} />
              </Field>
            ) : null}
            <Field label={t("Do you want to contest an election?", "क्या चुनाव लड़ना चाहते हैं?")} error={errors.contesting}>
              <Choice
                value={data.contesting}
                options={[
                  ["no", t("No", "नहीं")],
                  ["yes", t("Yes", "हाँ")],
                ]}
                onChange={(contesting) => patch({ contesting: contesting as RegistrationData["contesting"] })}
              />
            </Field>
            {data.contesting === "yes" ? (
              <>
                <Field label={t("Election", "चुनाव")} error={errors.electionType}>
                  <select
                    className={fieldClass}
                    value={data.electionType}
                    onChange={(e) => patch({ electionType: e.target.value as ElectionType, constituency: "" })}
                  >
                    <option value="">{t("Select election", "चुनाव चुनें")}</option>
                    {ELECTIONS.filter((item) => item.id !== "vidhanparishad" || hasCouncil(data.state)).map((item) => (
                      <option key={item.id} value={item.id}>{t(item.en, item.hi)}</option>
                    ))}
                  </select>
                </Field>
                <Field label={t("Constituency", "क्षेत्र")} error={errors.constituency}>
                  <select className={fieldClass} value={data.constituency} onChange={(e) => patch({ constituency: e.target.value })}>
                    <option value="">{t("Select constituency", "क्षेत्र चुनें")}</option>
                    {seats.map((seat) => (
                      <option key={seat.value} value={seat.value}>{seat.label}</option>
                    ))}
                  </select>
                </Field>
                <Field label={t("Seat category", "वर्ग")} error={errors.seatCategory}>
                  <select className={fieldClass} value={data.seatCategory} onChange={(e) => patch({ seatCategory: e.target.value as SeatCategory })}>
                    <option value="">{t("Select category", "वर्ग चुनें")}</option>
                    <option value="general">General</option>
                    <option value="sc">SC</option>
                    <option value="st">ST</option>
                    <option value="obc">OBC</option>
                    <option value="other">Other</option>
                  </select>
                </Field>
              </>
            ) : null}
          </div>
        ) : null}

        {step === 3 ? (
          <div className="grid gap-4">
            <YesNoField
              label={t("Is any legal case pending against you?", "क्या आपके विरुद्ध कोई मुकदमा विचाराधीन है?")}
              value={data.pendingCase}
              error={errors.pendingCase}
              onChange={(pendingCase) => patch({ pendingCase })}
              locale={locale}
            />
            {data.pendingCase === "yes" ? (
              <Field label={t("Case details", "मुकदमे का विवरण")} error={errors.pendingCaseDetails}>
                <textarea className={`${fieldClass} h-24 py-3`} value={data.pendingCaseDetails} onChange={(e) => patch({ pendingCaseDetails: e.target.value })} />
              </Field>
            ) : null}
            <YesNoField
              label={t("Have you ever been convicted, or are you on appeal?", "क्या सजा हुई है या अपील पर हैं?")}
              value={data.conviction}
              error={errors.conviction}
              onChange={(conviction) => patch({ conviction })}
              locale={locale}
            />
            {data.conviction === "yes" ? (
              <Field label={t("Conviction or appeal details", "सजा या अपील का विवरण")} error={errors.convictionDetails}>
                <textarea className={`${fieldClass} h-24 py-3`} value={data.convictionDetails} onChange={(e) => patch({ convictionDetails: e.target.value })} />
              </Field>
            ) : null}
            <YesNoField
              label={t("Have you ever been disqualified by the Election Commission?", "क्या चुनाव आयोग ने अयोग्य घोषित किया है?")}
              value={data.disqualified}
              error={errors.disqualified}
              onChange={(disqualified) => patch({ disqualified })}
              locale={locale}
            />
            {data.disqualified === "yes" ? (
              <Field label={t("Disqualification details", "अयोग्यता का विवरण")} error={errors.disqualificationDetails}>
                <textarea className={`${fieldClass} h-24 py-3`} value={data.disqualificationDetails} onChange={(e) => patch({ disqualificationDetails: e.target.value })} />
              </Field>
            ) : null}
            <label className="flex items-start gap-3 text-sm leading-6 text-[#314155]">
              <input
                type="checkbox"
                checked={data.declarationAccepted}
                onChange={(e) => patch({ declarationAccepted: e.target.checked })}
                className="mt-1"
              />
              {t(
                "I confirm that the information given is correct. If any of it is found to be false, my profile can be disabled.",
                "दी गई जानकारी सही है। गलत पाए जाने पर मेरी प्रोफ़ाइल अक्षम की जा सकती है।",
              )}
            </label>
            {errors.declaration ? <p className="text-sm text-[#c2410c]">{errors.declaration}</p> : null}
            {personName(data) ? (
              <p className="text-sm text-[#5b6b7c]">
                {t("Registering as", "पंजीकरण नाम")} {personName(data)}
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => go((step - 1) as 1 | 2)}
              className="inline-flex h-12 items-center rounded-full border border-[#d7dee8] px-5 text-sm font-semibold text-[#142033]"
            >
              {t("Back", "वापस")}
            </button>
          ) : null}
          {step < 3 ? (
            <button
              type="button"
              onClick={() => go((step + 1) as 2 | 3)}
              className="inline-flex h-12 items-center rounded-full bg-[#1f6feb] px-6 text-sm font-semibold text-white"
            >
              {t("Continue", "आगे बढ़ें")}
            </button>
          ) : (
            <button
              type="button"
              onClick={finish}
              className="inline-flex h-12 items-center rounded-full bg-[#1f6feb] px-6 text-sm font-semibold text-white"
            >
              {t("Complete Registration", "पंजीकरण पूरा करें")}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-[#142033]">
      {label}
      {children}
      {error ? <span className="font-medium text-[#c2410c]">{error}</span> : null}
    </label>
  );
}

function Choice({
  value,
  options,
  onChange,
}: {
  value: string;
  options: [string, string][];
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={`rounded-full border px-3 py-2 text-sm font-semibold ${
            value === id ? "border-[#1f6feb] bg-[#eaf2ff] text-[#1f6feb]" : "border-[#d7dee8] text-[#314155]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function YesNoField({
  label,
  value,
  error,
  onChange,
  locale,
}: {
  label: string;
  value: string;
  error?: string;
  onChange: (value: "yes" | "no") => void;
  locale: Locale;
}) {
  return (
    <Field label={label} error={error}>
      <Choice
        value={value}
        options={[
          ["no", say(locale, "No", "नहीं")],
          ["yes", say(locale, "Yes", "हाँ")],
        ]}
        onChange={(next) => onChange(next as "yes" | "no")}
      />
    </Field>
  );
}

function OtpField({
  label,
  value,
  verified,
  sent,
  otp,
  error,
  onValue,
  onSend,
  onOtp,
  onVerify,
  sendLabel,
  verifyLabel,
  type = "text",
}: {
  label: string;
  value: string;
  verified: boolean;
  sent: boolean;
  otp: string;
  error?: string;
  onValue: (value: string) => void;
  onSend: () => void;
  onOtp: (value: string) => void;
  onVerify: () => void;
  sendLabel: string;
  verifyLabel: string;
  type?: string;
}) {
  return (
    <Field label={label} error={error}>
      <div className="flex flex-col gap-2 md:flex-row">
        <input className={fieldClass} type={type} value={value} onChange={(e) => onValue(e.target.value)} />
        <button
          type="button"
          onClick={onSend}
          className="inline-flex h-12 shrink-0 items-center justify-center rounded-xl bg-[#142033] px-4 text-sm font-semibold text-white"
        >
          {verified ? "Verified" : sendLabel}
        </button>
      </div>
      {sent && !verified ? (
        <div className="mt-2 flex gap-2">
          <input className={fieldClass} value={otp} onChange={(e) => onOtp(e.target.value)} placeholder="OTP" />
          <button
            type="button"
            onClick={onVerify}
            className="inline-flex h-12 shrink-0 items-center rounded-xl bg-[#1f6feb] px-4 text-sm font-semibold text-white"
          >
            {verifyLabel}
          </button>
        </div>
      ) : null}
    </Field>
  );
}
