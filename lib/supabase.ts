import { createClient } from "@supabase/supabase-js";

type QuestionResponse = {
  questionText: string;
  selectedAnswers: string[];
};

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl as string, supabaseAnonKey as string)
  : null;

export async function saveQuestionResponse({
  questionText,
  selectedAnswers
}: QuestionResponse) {
  if (!supabase) {
    return { ok: false, skipped: true };
  }

  const { error } = await supabase.from("question_responses").insert({
    question_text: questionText,
    selected_answers: selectedAnswers
  });

  if (error) {
    console.warn("Supabase response save failed:", error.message);
    return { ok: false, skipped: false };
  }

  return { ok: true, skipped: false };
}
