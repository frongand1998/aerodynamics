import { useState } from "react";
import { CHAPTERS, type ChapterId } from "../chapters/types";
import { LessonCard } from "./LessonCard";
import { ExampleCard } from "./ExampleCard";
import { Calculator, type CalculatorConfig } from "./Calculator";

// Dynamic imports for chapter data
import {
  mechanicsLessons,
  mechanicsExamples,
  mechanicsCalculators,
} from "../chapters/mechanics-data";
import {
  thermodynamicsLessons,
  thermodynamicsExamples,
  thermodynamicsCalculators,
} from "../chapters/thermodynamics-data";
import {
  wavesLessons,
  wavesExamples,
  wavesCalculators,
} from "../chapters/waves-data";
import {
  electricityLessons,
  electricityExamples,
  electricityCalculators,
} from "../chapters/electricity-data";
import {
  opticsLessons,
  opticsExamples,
  opticsCalculators,
} from "../chapters/optics-data";
import {
  modernLessons,
  modernExamples,
  modernCalculators,
} from "../chapters/modern-data";
import {
  fluidLessons,
  fluidExamples,
  fluidsCalculators,
} from "../chapters/fluids-data";
import {
  aerodynamicsLessons,
  aerodynamicsExamples,
  aerodynamicsCalculators,
} from "../chapters/aerodynamics-data";
const dataMap: Record<
  ChapterId,
  {
    lessons: any[];
    examples: any[];
    calculators: CalculatorConfig[];
  }
> = {
  mechanics: {
    lessons: mechanicsLessons,
    examples: mechanicsExamples,
    calculators: mechanicsCalculators,
  },
  thermodynamics: {
    lessons: thermodynamicsLessons,
    examples: thermodynamicsExamples,
    calculators: thermodynamicsCalculators,
  },
  waves: {
    lessons: wavesLessons,
    examples: wavesExamples,
    calculators: wavesCalculators,
  },
  electricity: {
    lessons: electricityLessons,
    examples: electricityExamples,
    calculators: electricityCalculators,
  },
  optics: {
    lessons: opticsLessons,
    examples: opticsExamples,
    calculators: opticsCalculators,
  },
  modern: {
    lessons: modernLessons,
    examples: modernExamples,
    calculators: modernCalculators,
  },
  fluids: {
    lessons: fluidLessons,
    examples: fluidExamples,
    calculators: fluidsCalculators,
  },
  aerodynamics: {
    lessons: aerodynamicsLessons,
    examples: aerodynamicsExamples,
    calculators: aerodynamicsCalculators,
  },
};

interface ChapterViewProps {
  chapterId: ChapterId;
  onBack: () => void;
}

function ChapterView({ chapterId, onBack }: ChapterViewProps) {
  const chapter = CHAPTERS[chapterId];
  const data = dataMap[chapterId];
  const [activeTab, setActiveTab] = useState<
    "overview" | "lessons" | "examples" | "calculator"
  >("overview");

  return (
    <main className="page-shell chapter-view">
      <button className="back-button" onClick={onBack}>
        ← กลับไปหน้าหลัก
      </button>

      <section className="chapter-hero">
        <div className="hero-header">
          <span className="chapter-emoji-large">{chapter.emoji}</span>
          <div>
            <h1>{chapter.title}</h1>
            <p className="chapter-title-large">{chapter.titleTh}</p>
          </div>
        </div>
        <p className="chapter-description">{chapter.description}</p>
        <p className="chapter-description-thai">{chapter.descriptionTh}</p>

        <div className="chapter-topics-list">
          <h3>หัวข้อ:</h3>
          <div className="topics-tags">
            {chapter.topics.map((topic) => (
              <span key={topic} className="topic-badge">
                {topic}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="chapter-tabs">
        <div className="tab-navigation">
          <button
            className={`tab-button ${activeTab === "overview" ? "active" : ""}`}
            onClick={() => setActiveTab("overview")}
          >
            📚 Overview
          </button>
          <button
            className={`tab-button ${activeTab === "lessons" ? "active" : ""}`}
            onClick={() => setActiveTab("lessons")}
          >
            📖 Lessons
          </button>
          <button
            className={`tab-button ${activeTab === "examples" ? "active" : ""}`}
            onClick={() => setActiveTab("examples")}
          >
            🌍 Real Examples
          </button>
          <button
            className={`tab-button ${activeTab === "calculator" ? "active" : ""}`}
            onClick={() => setActiveTab("calculator")}
          >
            🧮 Calculator
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "overview" && (
            <div className="overview-content">
              <h2>{chapter.title} - Overview</h2>
              <p>ท บทนี้จะเรียนรู้เกี่ยวกับ {chapter.titleTh}</p>
              <p>เนื้อหาประกอบไปด้วย:</p>
              <ul>
                {chapter.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
              <p className="overview-note">
                ⭐ แต่ละบทมีบทเรียนละเอียด ตัวอย่างจากชีวิตจริง และ calculator
                ช่วยให้คุณเข้าใจง่ายขึ้น
              </p>
            </div>
          )}

          {activeTab === "lessons" && (
            <div className="lessons-content">
              <h2>Lessons</h2>
              <div className="lessons-grid">
                {data.lessons.map((lesson) => (
                  <LessonCard
                    key={lesson.id}
                    lesson={lesson}
                    color={chapter.color}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === "examples" && (
            <div className="examples-content">
              <h2>Real-World Examples</h2>
              <div className="examples-grid">
                {data.examples.map((example, index) => (
                  <ExampleCard
                    key={index}
                    example={example}
                    color={chapter.color}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === "calculator" && (
            <div className="calculator-content">
              <h2>Interactive Calculator</h2>
              <div className="calculators-grid">
                {data.calculators.map((calc, index) => (
                  <Calculator key={index} config={calc} color={chapter.color} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default ChapterView;
