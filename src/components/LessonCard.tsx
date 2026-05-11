interface LessonCardProps {
  lesson: {
    id: string;
    title: string;
    subtitle: string;
    formula: string;
    explanation: string;
    realWorld: string;
    calculation: string;
  };
  color: string;
}

export function LessonCard({ lesson, color }: LessonCardProps) {
  return (
    <div
      className="lesson-card"
      style={{ "--lesson-color": color } as React.CSSProperties}
    >
      <div className="lesson-header">
        <h3>{lesson.title}</h3>
        <p className="subtitle">{lesson.subtitle}</p>
      </div>

      <div className="formula-box">
        <span className="formula-label">📐 Formula</span>
        <code>{lesson.formula}</code>
      </div>

      <div className="lesson-section">
        <h4>📚 Explanation (อธิบาย)</h4>
        <p>{lesson.explanation}</p>
      </div>

      <div className="lesson-section">
        <h4>🌍 Real-World (ในชีวิตจริง)</h4>
        <p>{lesson.realWorld}</p>
      </div>

      <div className="lesson-section">
        <h4>🧮 Calculation (ตัวอย่างการคำนวณ)</h4>
        <p className="calculation">{lesson.calculation}</p>
      </div>
    </div>
  );
}
