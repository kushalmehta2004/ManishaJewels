"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: string;
  className?: string;
}

export function Accordion({ items, defaultOpen, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen || null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className={cn("divide-y-[0.5px] divide-petal-mid", className)}>
      {items.map((item) => (
        <div key={item.id} className="py-4">
          <button
            onClick={() => toggleItem(item.id)}
            className={cn(
              "w-full flex items-center justify-between text-left",
              "group transition-colors duration-300"
            )}
            aria-expanded={openId === item.id}
          >
            <span
              className={cn(
                "font-serif text-lg text-text-dark relative",
                "after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[0.5px] after:bg-gold",
                "after:transition-all after:duration-300",
                openId === item.id && "after:w-full"
              )}
            >
              {item.title}
            </span>
            <ChevronDown
              className={cn(
                "w-5 h-5 text-text-light transition-transform duration-400",
                openId === item.id && "rotate-180"
              )}
            />
          </button>
          <div
            className={cn(
              "overflow-hidden transition-all duration-400 ease-out",
              openId === item.id ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
            )}
          >
            <div className="text-body text-text-mid pb-2">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
