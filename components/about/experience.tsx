"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";

type Entry = {
  company: string;
  role: string;
  period: string;
  slug?: string;
  brandClass?: string;
};

const ENTRIES: Entry[] = [
  {
    company: "Linear",
    role: "Senior Design Engineer",
    period: "Mar 2024 – Present",
    slug: "linear",
    brandClass: "bg-[#5E6AD2]",
  },
  {
    company: "Vercel",
    role: "Product Designer",
    period: "Aug 2022 – Feb 2024",
    slug: "vercel",
    brandClass: "bg-[#0a0a0a]",
  },
  {
    company: "Stripe",
    role: "Design Engineer",
    period: "Jun 2021 – Jul 2022",
    slug: "stripe",
    brandClass: "bg-[#635BFF]",
  },
  {
    company: "Figma",
    role: "UI Engineer",
    period: "Sep 2019 – May 2021",
    slug: "figma",
    brandClass: "bg-[#A259FF]",
  },
  {
    company: "Notion",
    role: "Product Designer",
    period: "Jan 2018 – Aug 2019",
    slug: "notion",
    brandClass: "bg-[#111111]",
  },
  {
    company: "Airbnb",
    role: "Design Intern",
    period: "May 2017 – Dec 2017",
    slug: "airbnb",
    brandClass: "bg-[#FF5A5F]",
  },
  {
    company: "Freelance",
    role: "Designer & Developer",
    period: "2015 – 2017",
    brandClass: "bg-[#0AE448]",
  },
];

const COLLAPSED_COUNT = 2.5;
const ROW_HEIGHT = 64;
const ROW_GAP = 8;

export function Experience(): ReactNode {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const collapsedHeight =
    Math.floor(COLLAPSED_COUNT) * ROW_HEIGHT +
    Math.floor(COLLAPSED_COUNT) * ROW_GAP +
    (COLLAPSED_COUNT % 1) * ROW_HEIGHT;
  const hiddenCount = ENTRIES.length - Math.floor(COLLAPSED_COUNT);

  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-foreground text-[15px] font-semibold tracking-tight">
        Experience
      </h3>
      <div
        className={`border-foreground/5 bg-foreground/2 dark:bg-foreground/5 relative overflow-hidden rounded-4xl border px-2 pt-2 sm:px-4 sm:pt-4 ${
          open ? "pb-2 sm:pb-4" : "pb-0"
        }`}
      >
        <motion.div
          className="relative overflow-hidden"
          initial={false}
          animate={{
            height: open ? "auto" : collapsedHeight,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <ul className="flex flex-col gap-2">
            {ENTRIES.map((entry) => (
              <li
                key={`${entry.company}-${entry.period}`}
                className="bg-background border-foreground/5 flex min-h-[64px] items-center gap-4 rounded-3xl border p-2"
              >
                <CompanyLogo entry={entry} />
                <div className="flex min-w-0 flex-col">
                  <span className="text-foreground text-[17px] font-semibold tracking-tight sm:text-[18px]">
                    {entry.company}
                  </span>
                  <span className="text-foreground/65 mt-0.5 text-[14px] tracking-tight sm:text-[15px]">
                    {entry.role}
                    <span className="text-foreground/30 mx-2">•</span>
                    <span className="text-foreground/55">{entry.period}</span>
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <AnimatePresence>
          {!open && (
            <motion.div
              key="fade"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[64px] [mask-image:linear-gradient(to_bottom,_transparent_0%,_black_80%)] backdrop-blur-[10px]"
            />
          )}
        </AnimatePresence>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`focus-visible:outline-ring text-foreground flex w-full cursor-pointer items-center justify-center gap-1.5 bg-transparent text-[15px] font-medium tracking-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid ${
              open
                ? "relative mt-4"
                : "absolute inset-x-0 bottom-0 z-10 py-3 sm:py-4"
            }`}
          >
            {open ? "Show less" : `Show ${hiddenCount} more`}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              className="inline-flex"
            >
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          </button>
        )}
      </div>
    </div>
  );
}

function CompanyLogo({ entry }: { entry: Entry }): ReactNode {
  const initials = entry.company.charAt(0);
  return (
    <span
      className={`ring-foreground/8 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] ring-1 dark:ring-white/10 ${entry.slug ? "bg-white" : (entry.brandClass ?? "bg-white")}`}
      aria-hidden="true"
    >
      {entry.slug ? (
        <img
          src={`https://cdn.simpleicons.org/${entry.slug}`}
          alt=""
          width={24}
          height={24}
          className="h-6 w-6"
          draggable={false}
        />
      ) : (
        <span className="text-[18px] font-semibold tracking-tight text-white">
          {initials}
        </span>
      )}
    </span>
  );
}
