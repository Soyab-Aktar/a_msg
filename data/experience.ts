export type Question = {
  id: string;
  type: "single" | "multiple";
  text: string;
  options: string[];
  responseByAnswer?: Record<string, string>;
  paletteByAnswer?: Record<string, string>;
};

export const questions: Question[] = [
  {
    id: "sleep",
    type: "single",
    text: "Did you sleep well today? ;]",
    options: ["Yes 😴", "No ☕", "I need more sleep", "Barely alive 💀"]
  },
  {
    id: "season",
    type: "single",
    text: "Which season do you like the most?",
    options: ["Rainy 🌧️", "Winter ❄️", "Summer ☀️", "Autumn 🍂"],
    paletteByAnswer: {
      "Rainy 🌧️": "rainy",
      "Winter ❄️": "winter",
      "Summer ☀️": "summer",
      "Autumn 🍂": "autumn"
    }
  },
  {
    id: "rewrite",
    type: "single",
    text: "How many times do you think a shy friend rewrites a message before sending it?",
    options: ["2", "10", "27", "Infinite ♾️"],
    responseByAnswer: {
      "Infinite ♾️": "You understand shy people too well 😭"
    }
  },
  {
    id: "tea-summer",
    type: "single",
    text: "What do you think about your tea-loving friend surviving summer with endless cups of tea?",
    options: [
      "Legendary behavior ☕",
      "Tea is life",
      "Slightly concerning 😭",
      "Respectable dedication"
    ]
  },
  {
    id: "friendship",
    type: "multiple",
    text: "What makes online friendships special?",
    options: [
      "Different cultures 🌏",
      "Honest conversations 💬",
      "Shared interests 🎮",
      "Random timing ⏳",
      "Comfortable communication ✨"
    ]
  },
  {
    id: "music",
    type: "single",
    text: "I usually listen to ambient, fresh melody, and instrumental music while coding. What’s your music taste?",
    options: [
      "Ambient / Calm 🎧",
      "Lofi 🌙",
      "Pop 🎵",
      "Rock 🎸",
      "Everything ✨",
      "Depends on mood"
    ]
  },
  {
    id: "coding",
    type: "single",
    text: "What comes to your mind when you hear the word 'coding'?",
    options: ["Magic ✨", "Coffee ☕", "Endless bugs 🐛", "Stress 💀", "Creativity 🎨"],
    responseByAnswer: {
      "Endless bugs 🐛": "Most realistic answer detected."
    }
  }
];

export const typingSequence = [
  "Analyzing responses...",
  "Checking friendship data...",
  "Detecting kindness levels...",
  "Reducing shyness...",
  "Generating final output...",
  "Preparing surprise reveal..."
];

export const finalMessage = [
  "Thank you for becoming my friend.",
  "You may not realize it, but talking with you has helped me become less shy and more comfortable communicating with people.",
  "As someone who spent most of his time quietly behind screens, code, and projects, that genuinely means a lot to me.",
  "I wanted to create something using the skill I know best — coding.",
  "So this small website is simply my way of saying thank you:\nfor being kind, supportive, memorable, and a respected senior friend.",
  "From,",
  "EVO :)"
];
