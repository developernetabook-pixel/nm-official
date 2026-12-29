"use client";

import Link from "next/link";
import { useState } from "react";
import {
  PLAN_FEATURES,
  PLAN_PRICES,
  PLAN_TERMS,
  PLANS,
  discountPercent,
  formatRupees,
  type PlanId,
  type PlanTerm,
} from "@/lib/plans";

const metal: Record<PlanId, string> = {
  silver: "from-[#f7f7f8] to-[#d9d9de] text-[#1c1917] border-[#c4c4c8]",
  gold: "from-[#fbf3d8] to-[#e4c56a] text-[#3a2c12] border-[#d4b15a]",
  platinum: "from-[#6e92b0] to-[#3c5e7a] text-white border-[#2c4a64]",
  elite: "from-[#161616] to-[#0a0a0a] text-[#f6f1e7] border-[#c6a15b]",
};

export function PlansBoard() {
  const [compare, setCompare] = useState(false);
  const [term, setTerm] = useState<PlanTerm>("year");
  const [chosen, setChosen] = useState<PlanId | null>(null);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold tracking-[0.16em] text-[#1f6feb] uppercase">
            For politicians
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#142033]">
            Pricing plans
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-[#5b6b7c]">
            Silver, Gold, and Platinum are sold for 3 months, 6 months, or 1 year. Elite is not for sale.
          </p>
        </div>
        <div className="inline-flex rounded-full border border-[#e4ebf3] bg-white p-1">
          <button
            type="button"
            onClick={() => setCompare(false)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              compare ? "text-[#5b6b7c]" : "bg-[#142033] text-white"
            }`}
          >
            Pricing Plan
          </button>
          <button
            type="button"
            onClick={() => setCompare(true)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              compare ? "bg-[#142033] text-white" : "text-[#5b6b7c]"
            }`}
          >
            Compare Plans
          </button>
        </div>
      </div>

      {!compare ? (
        <>
          <div className="mt-8 inline-flex rounded-full border border-[#e4ebf3] bg-[#f7f9fc] p-1">
            {PLAN_TERMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTerm(item.id)}
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  term === item.id ? "bg-white text-[#142033] shadow-sm" : "text-[#5b6b7c]"
                }`}
              >
                {item.en}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-4 lg:grid-cols-4">
            {PLANS.map((plan) => {
              const price = plan.id === "elite" ? null : PLAN_PRICES[plan.id][term];
              return (
                <article
                  key={plan.id}
                  className={`rounded-[1.5rem] border bg-gradient-to-b p-5 ${metal[plan.id]}`}
                >
                  <p className="text-sm font-semibold tracking-[0.12em] uppercase">{plan.en}</p>
                  <p className="mt-3 text-sm leading-6 opacity-80">{plan.lineEn}</p>
                  {price ? (
                    <div className="mt-5">
                      <p className="text-sm line-through opacity-60">{formatRupees(price.was)}</p>
                      <p className="text-3xl font-semibold">{formatRupees(price.now)}</p>
                      <p className="mt-1 text-xs font-semibold">
                        {discountPercent(price.was, price.now)}% off · {PLAN_TERMS.find((item) => item.id === term)?.en}
                      </p>
                    </div>
                  ) : (
                    <p className="mt-5 text-2xl font-semibold">Not for sale</p>
                  )}
                  <button
                    type="button"
                    onClick={() => setChosen(plan.id)}
                    className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-white/90 text-sm font-semibold text-[#142033]"
                  >
                    {plan.ctaEn}
                  </button>
                </article>
              );
            })}
          </div>
        </>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-[1.5rem] border border-[#e4ebf3] bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#f7f9fc] text-[#142033]">
              <tr>
                <th className="px-4 py-3 font-semibold">Feature</th>
                {PLANS.map((plan) => (
                  <th key={plan.id} className="px-4 py-3 font-semibold">
                    {plan.en}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PLAN_FEATURES.map((feature) => (
                <tr key={feature.en} className="border-t border-[#e4ebf3]">
                  <td className="px-4 py-3 text-[#314155]">{feature.en}</td>
                  {(["silver", "gold", "platinum", "elite"] as PlanId[]).map((id) => (
                    <td key={id} className="px-4 py-3 font-semibold text-[#142033]">
                      {feature[id].on ? "Yes" : "—"}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {chosen ? (
        <p className="mt-6 rounded-2xl border border-[#e4ebf3] bg-[#f7f9fc] px-4 py-3 text-sm text-[#314155]">
          {chosen === "elite"
            ? "Elite is given by the Neta Manch team. It is not sold on this page."
            : `${PLANS.find((plan) => plan.id === chosen)?.en} is selected for ${PLAN_TERMS.find((item) => item.id === term)?.en}. Payment stays in preview on this website.`}
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/politicians/register"
          className="inline-flex h-11 items-center rounded-full bg-[#1f6feb] px-5 text-sm font-semibold text-white"
        >
          Join as a Politician
        </Link>
        <Link
          href="/login"
          className="inline-flex h-11 items-center rounded-full border border-[#d7dee8] px-5 text-sm font-semibold text-[#142033]"
        >
          Login
        </Link>
      </div>
    </div>
  );
}
