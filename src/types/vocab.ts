// src/types/vocab.ts
export type NounEntry = {
  type: "noun";
  word: string;
  article: "der" | "die" | "das";
  plural: string;
  translation: string;
  examples: string[];
};

export type VerbEntry = {
  type: "verb";
  word: string;
  translation: string;
  conjugations: {
    ich: string;
    du: string;
    "er/sie/es": string;
    wir: string;
    ihr: string;
    "sie/Sie": string;
  };
  examples: string[];
};

export type AdjectiveEntry = {
  type: "adjective";
  word: string;
  translation: string;
  comparative: string;
  superlative: string;
  examples: string[];
};

export type VocabEntry = NounEntry | VerbEntry | AdjectiveEntry;
