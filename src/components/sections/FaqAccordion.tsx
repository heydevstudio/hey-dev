"use client";

import { useId, useState } from "react";

import { LuChevronDown } from "react-icons/lu";

import type { FaqItem } from "@/content/faq";

type Props = {
  items: FaqItem[];
};

export function FaqAccordion({ items }: Props) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="flex flex-col gap-3">
      {items.map(({ question, answer }, index) => {
        const isOpen = openIndex === index;
        const answerId = `${baseId}-answer-${index}`;

        return (
          <div
            key={question}
            data-reveal
            className="overflow-hidden rounded-md border border-line bg-bg-elevated"
          >
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={answerId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-item leading-normal font-medium text-foreground"
              >
                <span>{question}</span>
                <LuChevronDown
                  aria-hidden="true"
                  className={`h-7.5 w-5 shrink-0 text-accent transition-transform motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div
              id={answerId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,margin] motion-reduce:transition-none ${isOpen ? "-mt-2.25 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-155 px-6 pb-5 text-body text-muted md:text-body-md">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
