"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { interests, type InterestId } from "@/data/products";
import { ageBands, budgets, findGifts, type GiftAnswers } from "@/lib/filters";
import { ProductGrid } from "@/components/product-card";

type Step = keyof GiftAnswers;

const steps: { id: Step; question: string; options: readonly { id: string; name: string }[] }[] = [
  { id: "age", question: "How old is the child?", options: ageBands },
  { id: "budget", question: "What is your budget?", options: budgets },
  { id: "interest", question: "What do they enjoy most?", options: interests },
];

export function GiftFinder() {
  const [answers, setAnswers] = useState<Partial<GiftAnswers>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);

  const step = steps.find(({ id }) => !answers[id]);
  const done = !step;
  const results = done ? findGifts(answers as GiftAnswers) : null;

  // After each tap, move focus to the next question or the results.
  useEffect(() => {
    if (started.current) heading.current?.focus({ preventScroll: true });
  }, [step?.id]);

  function choose(id: Step, value: string) {
    started.current = true;
    setAnswers((previous) => ({ ...previous, [id]: value as InterestId }));
  }

  function clear(id?: Step) {
    started.current = true;
    setAnswers((previous) => (id ? { ...previous, [id]: undefined } : {}));
  }

  return (
    <section id="gift-finder" aria-labelledby="gift-title" className="overflow-hidden bg-sky pt-12 pb-12 md:py-24">
      <div className="wrap">
        <div className="relative flex min-h-[150px] flex-col justify-center pr-[37%] md:min-h-[230px] md:pr-[32%]">
          <h2 id="gift-title" className="section-title">
            Gift confuse? Main help karta hoon.
          </h2>
          <p className="mt-2 leading-snug md:text-[19px]">Three taps, and we will suggest a toy.</p>
          <Image
            src="/products/smart-robot-buddy.webp"
            alt=""
            width={1000}
            height={1200}
            sizes="(min-width: 768px) 330px, 40vw"
            className="absolute right-[1%] bottom-[-62px] h-auto w-[40%] max-w-[210px] md:right-[3%] md:bottom-[-90px] md:max-w-[320px]"
          />
        </div>

        <div className="relative mt-4 rounded-panel bg-white p-5 shadow-card md:mt-7 md:p-10">
          {steps.some(({ id }) => answers[id]) && (
            <ul aria-label="Your answers" className="mb-4 flex flex-wrap gap-2">
              {steps.map(({ id, options }) => {
                const answer = options.find((option) => option.id === answers[id]);
                if (!answer) return null;
                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => clear(id)}
                      aria-label={`Change answer: ${answer.name}`}
                      className="press min-h-11 rounded-full bg-highlight px-4 text-[15px] font-semibold"
                    >
                      {answer.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {step && (
            <>
              <h3 ref={heading} tabIndex={-1} className="text-[25px] leading-tight outline-none md:text-[34px]">
                {step.question}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
                {step.options.map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => choose(step.id, option.id)}
                    className="press flex min-h-18 items-center justify-center rounded-[20px] bg-sky px-3 text-center text-[17px] leading-tight font-semibold hover:bg-[#d3dbff] md:min-h-28 md:text-[20px]"
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </>
          )}

          {results && (
            <div data-testid="gift-results">
              <h3 ref={heading} tabIndex={-1} className="text-[25px] leading-tight outline-none md:text-[34px]">
                {results.exact.length > 0 ? "These fit all three" : "Closest to what you asked for"}
              </h3>
              {results.exact.length === 0 && (
                <p className="mt-1">Nothing matches all three answers, but these come close.</p>
              )}
              <div className="mt-4">
                <ProductGrid products={results.exact.length > 0 ? results.exact : results.close} headingLevel="h3" />
              </div>
              {results.exact.length > 0 && (
                <>
                  <h3 className="mt-8 text-[20px] leading-tight md:text-[24px]">Close matches</h3>
                  <div className="mt-3">
                    <ProductGrid products={results.close} headingLevel="h3" />
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={() => clear()}
                className="press mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-navy px-6 font-semibold"
              >
                <RotateCcw size={18} aria-hidden="true" />
                Start again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
