// src/components/DrillContainer.tsx
import React, { useState } from "react";
import vocab from "../data/vocab.json";
import { VocabEntry } from "../types/vocab";

import NounDrill from "./NounDrill";
import VerbDrill from "./VerbDrill";
// import AdjectiveDrill from "./AdjectiveDrill";

const DrillContainer: React.FC = () => {
  const [index, setIndex] = useState(0);
  const entry = vocab[index] as VocabEntry;

  const nextEntry = () => {
    setIndex((prev) => (prev + 1) % vocab.length);
  };

  const renderDrill = () => {
    switch (entry.type) {
      case "noun":
        return <NounDrill entry={entry} onNext={nextEntry} />;
      case "verb":
        return <VerbDrill entry={entry} onNext={nextEntry} />;
      case "adjective":
      // return <AdjectiveDrill entry={entry} onNext={nextEntry} />;
      default:
        return <div>Unknown type</div>;
    }
  };

  return <div className="Drill-body">{renderDrill()}</div>;
};

export default DrillContainer;
