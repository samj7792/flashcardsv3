// src/components/VerbDrill.tsx
import React, { useState } from "react";
import { VerbEntry } from "../types/vocab";

type Props = {
  entry: VerbEntry;
  onNext: () => void;
};

const VerbDrill: React.FC<Props> = ({ entry, onNext }) => {
  const [translation, setTranslation] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");

  const checkAnswer = () => {
    const translationCorrect =
      translation.trim().toLowerCase() === entry.translation.toLowerCase();

    if (translationCorrect) {
      setFeedback("✅ Correct!");
    } else {
      setFeedback(`❌ Correct: ${entry.word} = ${entry.translation}`);
    }
  };

  return (
    <div className="border rounded-xl p-4 shadow-md max-w-md mx-auto">
      <p className="text-lg mb-2">Verb Drill</p>
      <p className="mb-2">Word: {entry.word}</p>

      <input
        type="text"
        placeholder="Type translation"
        value={translation}
        onChange={(e) => setTranslation(e.target.value)}
        className="border p-2 rounded w-full mb-2"
      />

      <button
        onClick={checkAnswer}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Check
      </button>

      {feedback && <p className="mt-2">{feedback}</p>}

      <button onClick={onNext} className="bg-gray-300 px-4 py-2 rounded mt-2">
        Next
      </button>
    </div>
  );
};

export default VerbDrill;
