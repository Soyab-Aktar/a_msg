"use client";

import { motion } from "framer-motion";
import type { Question } from "@/data/experience";

type QuestionCardProps = {
  question: Question;
  index: number;
  total: number;
  selectedAnswers: string[];
  response: string | null;
  isAdvancing: boolean;
  onOptionSelect: (answer: string) => void;
  onContinue: () => void;
};

export function QuestionCard({
  question,
  index,
  total,
  selectedAnswers,
  response,
  isAdvancing,
  onOptionSelect,
  onContinue
}: QuestionCardProps) {
  const isMultiple = question.type === "multiple";
  const hasSelection = selectedAnswers.length > 0;

  return (
    <motion.section
      key={question.id}
      initial={{ opacity: 0, y: 26, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -18, scale: 0.98 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="soft-shadow premium-border w-full max-w-2xl rounded-[2rem] bg-card/90 p-5 backdrop-blur-md sm:p-8 md:p-10"
    >
      <div className="mb-8 flex items-center justify-between gap-4">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10">
          <motion.div
            className="h-full rounded-full bg-blue"
            initial={{ width: 0 }}
            animate={{ width: `${((index + 1) / total) * 100}%` }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          />
        </div>
        <span className="shrink-0 rounded-full border border-black/10 px-3 py-1 text-xs font-semibold text-ink/55">
          {index + 1}/{total}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08, duration: 0.45 }}
      >
        <p className="text-balance font-heading text-3xl font-black leading-[1.08] text-ink sm:text-4xl md:text-5xl">
          {question.text}
        </p>
        {isMultiple ? (
          <p className="mt-4 text-sm font-bold text-ink/48">
            Choose any that feel true, then continue.
          </p>
        ) : null}
      </motion.div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {question.options.map((option, optionIndex) => {
          const isSelected = selectedAnswers.includes(option);
          const isDisabled = isAdvancing || (!isMultiple && hasSelection);
          return (
            <motion.button
              key={option}
              type="button"
              disabled={isDisabled}
              onClick={() => onOptionSelect(option)}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.16 + optionIndex * 0.055,
                duration: 0.4,
                ease: "easeOut"
              }}
              whileHover={isDisabled ? undefined : { scale: 1.025 }}
              whileTap={isDisabled ? undefined : { scale: 0.99 }}
              className={`min-h-14 rounded-2xl border px-5 py-4 text-left text-base font-bold transition duration-300 sm:min-h-16 ${
                isSelected
                  ? "border-blue bg-blue text-white shadow-[0_16px_40px_rgba(27,104,125,0.22)]"
                  : "border-black/10 bg-white/70 text-ink hover:border-blue/30 hover:bg-white"
              } ${!isMultiple && hasSelection && !isSelected ? "opacity-45" : ""}`}
            >
              <span className="flex items-center justify-between gap-3">
                <span>{option}</span>
                {isMultiple ? (
                  <span
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[10px] transition ${
                      isSelected
                        ? "border-white bg-white text-blue"
                        : "border-black/15 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                ) : null}
              </span>
            </motion.button>
          );
        })}
      </div>

      <motion.div
        className="mt-6 min-h-8"
        initial={false}
        animate={{ opacity: response ? 1 : 0, y: response ? 0 : 8 }}
        transition={{ duration: 0.35 }}
      >
        {response ? (
          <p className="inline-flex rounded-full bg-yellow/20 px-4 py-2 text-sm font-bold text-ink/70">
            {response}
          </p>
        ) : null}
      </motion.div>

      {isMultiple ? (
        <motion.div
          initial={false}
          animate={{
            opacity: hasSelection ? 1 : 0.55,
            y: hasSelection ? 0 : 6
          }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="mt-2 flex justify-end"
        >
          <motion.button
            type="button"
            disabled={!hasSelection || isAdvancing}
            onClick={onContinue}
            whileHover={!hasSelection || isAdvancing ? undefined : { scale: 1.03 }}
            whileTap={!hasSelection || isAdvancing ? undefined : { scale: 0.99 }}
            className="min-h-13 rounded-full bg-blue px-6 py-3 text-sm font-black text-white shadow-[0_18px_45px_rgba(27,104,125,0.2)] transition disabled:cursor-not-allowed disabled:bg-ink/20 disabled:text-ink/38"
          >
            Continue
          </motion.button>
        </motion.div>
      ) : null}
    </motion.section>
  );
}
