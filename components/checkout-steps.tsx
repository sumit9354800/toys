import { Check } from "lucide-react";

const steps = ["Cart", "Your details", "WhatsApp"];

/** `current` counts from 0. */
export function CheckoutSteps({ current }: { current: number }) {
  return (
    <ol aria-label="Order steps" className="mb-7 flex items-center gap-2 md:mb-10 md:max-w-[520px] md:gap-3">
      {steps.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step} aria-current={active ? "step" : undefined} className={`flex items-center gap-2 md:gap-3 ${index > 0 ? "flex-1" : ""}`}>
            {index > 0 && <span aria-hidden="true" className={`h-0.5 min-w-3 flex-1 rounded-full ${done || active ? "bg-navy" : "bg-line"}`} />}
            <span
              aria-hidden="true"
              className={`grid size-7 shrink-0 place-items-center rounded-full text-[15px] leading-none font-bold ${done ? "bg-navy text-white" : active ? "bg-highlight" : "bg-line text-muted"}`}
            >
              {done ? <Check size={16} strokeWidth={3} /> : index + 1}
            </span>
            <span className={`text-[15px] leading-none whitespace-nowrap ${active ? "font-bold" : "text-muted max-[374px]:sr-only"}`}>{step}</span>
          </li>
        );
      })}
    </ol>
  );
}
