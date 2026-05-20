"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useState } from "react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { QuestionCard } from "@/components/QuestionCard";
import { finalMessage, questions, typingSequence } from "@/data/experience";
import { useAmbientTone } from "@/hooks/useAmbientTone";
import { saveQuestionResponse } from "@/lib/supabase";

type Stage = "landing" | "questions" | "typing" | "final";

export function Experience() {
  const [stage, setStage] = useState<Stage>("landing");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]);
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [microResponse, setMicroResponse] = useState<string | null>(null);
  const [mood, setMood] = useState("default");
  const { ambientEnabled, toggleAmbient, stopAmbient } = useAmbientTone();

  const currentQuestion = questions[questionIndex];

  const startExperience = useCallback(() => {
    setStage("questions");
  }, []);

  const moveForward = useCallback(() => {
    setSelectedAnswers([]);
    setMicroResponse(null);
    setIsAdvancing(false);

    if (questionIndex + 1 >= questions.length) {
      setStage("typing");
      stopAmbient();
      return;
    }

    setQuestionIndex((index) => index + 1);
  }, [questionIndex, stopAmbient]);

  const persistAnswer = useCallback(
    (answers: string[]) => {
      if (!currentQuestion) return;

      void saveQuestionResponse({
        questionText: currentQuestion.text,
        selectedAnswers: answers
      });
    },
    [currentQuestion]
  );

  const handleOptionSelect = useCallback(
    (answer: string) => {
      if (!currentQuestion || isAdvancing) return;

      if (currentQuestion.type === "multiple") {
        setSelectedAnswers((answers) =>
          answers.includes(answer)
            ? answers.filter((selected) => selected !== answer)
            : [...answers, answer]
        );
        return;
      }

      if (selectedAnswers.length > 0) return;

      const answers = [answer];
      setSelectedAnswers(answers);
      setMicroResponse(currentQuestion.responseByAnswer?.[answer] ?? null);

      const nextMood = currentQuestion.paletteByAnswer?.[answer];
      if (nextMood) {
        setMood(nextMood);
      }

      persistAnswer(answers);

      const pause = currentQuestion.responseByAnswer?.[answer] ? 1450 : 920;
      setIsAdvancing(true);
      window.setTimeout(() => {
        moveForward();
      }, pause);
    },
    [currentQuestion, isAdvancing, moveForward, persistAnswer, selectedAnswers.length]
  );

  const continueMultipleChoice = useCallback(() => {
    if (!currentQuestion || currentQuestion.type !== "multiple") return;
    if (selectedAnswers.length === 0 || isAdvancing) return;

    setIsAdvancing(true);
    persistAnswer(selectedAnswers);
    window.setTimeout(() => {
      moveForward();
    }, 720);
  }, [currentQuestion, isAdvancing, moveForward, persistAnswer, selectedAnswers]);

  const isFinalStage = stage === "typing" || stage === "final";

  return (
    <main className="safe-height relative isolate overflow-hidden">
      <AmbientBackground darkened={isFinalStage} mood={mood} />
      <div
        className={`relative z-10 flex min-h-svh w-full items-center justify-center px-4 py-8 sm:px-6 ${stage === "final" ? "items-start lg:items-center" : ""
          }`}
      >
        <AnimatePresence mode="wait">
          {stage === "landing" ? (
            <LandingScreen
              key="landing"
              ambientEnabled={ambientEnabled}
              onAmbientToggle={toggleAmbient}
              onStart={startExperience}
            />
          ) : null}

          {stage === "questions" && currentQuestion ? (
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              index={questionIndex}
              total={questions.length}
              selectedAnswers={selectedAnswers}
              response={microResponse}
              isAdvancing={isAdvancing}
              onOptionSelect={handleOptionSelect}
              onContinue={continueMultipleChoice}
            />
          ) : null}

          {stage === "typing" ? (
            <TypingSequence key="typing" onComplete={() => setStage("final")} />
          ) : null}

          {stage === "final" ? <FinalReveal key="final" /> : null}
        </AnimatePresence>
      </div>
    </main>
  );
}

function LandingScreen({
  ambientEnabled,
  onAmbientToggle,
  onStart
}: {
  ambientEnabled: boolean;
  onAmbientToggle: () => void;
  onStart: () => void;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="grid w-full max-w-5xl gap-8 md:grid-cols-[1.08fr_0.92fr] md:items-center"
    >
      <div className="max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.45 }}
          className="mb-5 inline-flex rounded-full border border-black/10 bg-card/60 px-4 py-2 text-sm font-bold text-blue backdrop-blur-md"
        >
          404 Shyness Not Found
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.58 }}
          className="text-balance font-heading text-5xl font-black leading-[0.98] text-ink sm:text-6xl lg:text-7xl"
        >
          Hello 👋
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.31, duration: 0.5 }}
          className="mt-6 max-w-xl space-y-3 text-lg leading-8 text-ink/68 sm:text-xl"
        >
          <p>I created something small using my coding skills.</p>
          <p>
            It’s a short interactive experience with a few questions, and at the
            end, there’s a small surprise waiting for you ✨
          </p>
          <p>So take your time, relax, and enjoy the experience.</p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <motion.button
            type="button"
            onClick={onStart}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.99 }}
            className="min-h-14 rounded-full bg-blue px-7 py-4 text-base font-black text-white shadow-[0_20px_55px_rgba(27,104,125,0.24)] transition hover:bg-[#155a6d]"
          >
            Start Experience
          </motion.button>
          <motion.button
            type="button"
            onClick={onAmbientToggle}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.99 }}
            className="min-h-14 rounded-full border border-black/10 bg-card/70 px-7 py-4 text-base font-black text-ink backdrop-blur-md transition hover:bg-white"
          >
            {ambientEnabled ? "Ambient On" : "Enable Ambient Mode 🎧"}
          </motion.button>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.28, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="soft-shadow premium-border relative min-h-[22rem] overflow-hidden rounded-[2.2rem] bg-card/72 p-5 backdrop-blur-xl sm:min-h-[28rem]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(70,177,172,0.28),transparent_36%),radial-gradient(circle_at_84%_72%,rgba(231,169,34,0.3),transparent_34%)]" />
        <div className="thai-pattern absolute inset-0 opacity-[0.08]" />
        <div className="relative flex h-full min-h-[20rem] flex-col justify-between rounded-[1.6rem] border border-black/10 bg-white/42 p-5">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-red" />
            <span className="h-3 w-3 rounded-full bg-yellow" />
            <span className="h-3 w-3 rounded-full bg-teal" />
          </div>
          <div>
            <p className="font-mono text-sm font-bold text-ink/45">small website / thoughtful surprise</p>
            <p className="mt-3 font-heading text-4xl font-black leading-none text-blue sm:text-5xl">
              soft curiosity,
              <br />
              one click at a time
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["India", "Thailand", "Friendship"].map((label) => (
              <div key={label} className="rounded-2xl bg-card/75 p-3 text-center text-xs font-black text-ink/55">
                {label}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}

function TypingSequence({ onComplete }: { onComplete: () => void }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [visibleText, setVisibleText] = useState("");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      const timeout = window.setTimeout(onComplete, 1200);
      return () => window.clearTimeout(timeout);
    }

    const line = typingSequence[lineIndex];
    if (!line) {
      const timeout = window.setTimeout(onComplete, 1450);
      return () => window.clearTimeout(timeout);
    }

    if (visibleText.length < line.length) {
      const timeout = window.setTimeout(() => {
        setVisibleText(line.slice(0, visibleText.length + 1));
      }, 42);
      return () => window.clearTimeout(timeout);
    }

    const pause = lineIndex === typingSequence.length - 1 ? 1100 : 650;
    const timeout = window.setTimeout(() => {
      setLineIndex((index) => index + 1);
      setVisibleText("");
    }, pause);
    return () => window.clearTimeout(timeout);
  }, [lineIndex, onComplete, reducedMotion, visibleText]);

  const completedLines = typingSequence.slice(0, lineIndex);

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.65 }}
      className="w-full max-w-2xl text-white"
    >
      <div className="rounded-[2rem] border border-white/12 bg-black/24 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.28)] backdrop-blur-md sm:p-8">
        <p className="mb-7 text-sm font-bold uppercase text-white/45">
          preparing reveal
        </p>
        <div className="min-h-72 space-y-4 font-mono text-base font-bold leading-relaxed sm:text-xl">
          {completedLines.map((line) => (
            <p key={line} className="text-white/52">
              {">"} {line}
            </p>
          ))}
          {lineIndex < typingSequence.length ? (
            <p>
              {">"} {visibleText}
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="ml-1 inline-block h-5 w-2 translate-y-1 rounded-sm bg-yellow"
              />
            </p>
          ) : (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="pt-3 font-heading text-2xl font-black text-yellow sm:text-3xl"
            >
              Final message ready ✨
            </motion.p>
          )}
        </div>
      </div>
    </motion.section>
  );
}

function FinalReveal() {
  const [imageReady, setImageReady] = useState(true);
  const message = useMemo(() => finalMessage, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="grid w-full max-w-6xl gap-8 py-6 text-white lg:grid-cols-[0.88fr_1.12fr] lg:items-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2.1rem] border border-white/14 bg-white/8 shadow-[0_35px_120px_rgba(70,177,172,0.22)] backdrop-blur-md"
      >
        <div className="absolute -inset-14 bg-[radial-gradient(circle,rgba(70,177,172,0.34),transparent_56%)]" />
        {imageReady ? (
          <motion.img
            src="/final-image.jpg"
            alt="A respected senior friend"
            onError={() => setImageReady(false)}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.25 }}
            className="relative h-full w-full object-cover"
          />
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1 }}
            className="relative flex h-full flex-col items-center justify-center p-8 text-center"
          >
            <div className="mb-6 grid h-28 w-28 place-items-center rounded-full bg-card text-5xl shadow-[0_20px_60px_rgba(0,0,0,0.18)]">
              🇹🇭
            </div>
            <p className="font-heading text-3xl font-black leading-tight">
              Senior Friend
            </p>
            <p className="mt-3 text-sm font-bold text-white/62">
              Place final-image.jpg in /public to reveal a personal photo.
            </p>
          </motion.div>
        )}
      </motion.div>

      <div className="mx-auto w-full max-w-2xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.55 }}
          className="mb-5 inline-flex rounded-full border border-white/12 bg-white/8 px-4 py-2 text-sm font-black text-yellow backdrop-blur-md"
        >
          Thank-You
        </motion.p>
        <div className="space-y-5">
          {message.map((paragraph, index) => (
            <motion.p
              key={paragraph}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.55 + index * 0.14,
                duration: 0.62,
                ease: [0.22, 1, 0.36, 1]
              }}
              className={`text-balance whitespace-pre-line leading-8 text-white/78 ${index === 0
                  ? "font-heading text-4xl font-black leading-tight text-white sm:text-5xl"
                  : "text-base sm:text-lg"
                } ${index >= message.length - 2 ? "font-bold text-white/88" : ""}`}
            >
              {paragraph}
            </motion.p>
          ))}
        </div>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 0.65 }}
          className="mt-9 rounded-[1.5rem] border border-white/12 bg-white/8 p-4 backdrop-blur-md"
        >
          <p className="mb-3 text-center text-sm font-black uppercase text-white/45">
            Connection Established
          </p>
          <div className="flex items-center justify-center gap-4 text-3xl sm:text-4xl">
            <span aria-label="India">🇮🇳</span>
            <span className="relative h-1 w-24 overflow-hidden rounded-full bg-white/14 sm:w-36">
              <span className="absolute inset-y-0 left-0 w-1/2 rounded-full bg-linear-to-r from-teal via-yellow to-orange [animation:line-travel_2.4s_ease-in-out_infinite]" />
            </span>
            <span aria-label="Thailand">🇹🇭</span>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
