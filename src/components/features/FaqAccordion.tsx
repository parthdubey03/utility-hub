"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export default function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((faq, idx) => (
        <div key={idx} className="border border-gray-100 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            className="w-full flex items-center justify-between p-4 text-left"
          >
            <span className="font-medium text-gray-800 text-sm pr-4">
              {faq.question}
            </span>
            <ChevronDown
              className={cn(
                "w-4 h-4 text-gray-400 shrink-0 transition-transform",
                openIdx === idx && "rotate-180"
              )}
            />
          </button>
          {openIdx === idx && (
            <div className="px-4 pb-4">
              <p className="text-gray-500 text-sm">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
