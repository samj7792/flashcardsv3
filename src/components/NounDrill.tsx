// src/components/NounDrill.tsx
import React, { useState } from "react";
import { NounEntry } from "../types/vocab";

type Props = {
  entry: NounEntry;
  onNext: () => void;
};

const NounDrill: React.FC<Props> = ({ entry, onNext }) => {
  const [selectedArticle, setSelectedArticle] = useState<string>("");
  const [translation, setTranslation] = useState<string>("");
  const [feedback, setFeedback] = useState<string>("");

  const checkAnswer = () => {
    const articleCorrect = selectedArticle === entry.article;
    const translationCorrect =
      translation.trim().toLowerCase() === entry.translation.toLowerCase();

    if (articleCorrect && translationCorrect) {
      setFeedback("✅ Correct!");
    } else {
      setFeedback(
        `❌ Correct: ${entry.article} ${entry.word} = ${entry.translation}`
      );
    }
  };

  return (
    <>
      <p>Noun Drill</p>
      <p>Word: {entry.word}</p>

      <div>
        {["der", "die", "das"].map((a) => (
          <button
            key={a}
            onClick={() => setSelectedArticle(a)}
            className={`Article-button ${
              selectedArticle === a ? "bg-blue-500 text-white" : "bg-gray-200"
            }`}
          >
            {a}
          </button>
        ))}
      </div>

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
    </>
  );
};

export default NounDrill;
