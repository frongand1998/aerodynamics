import { useState } from "react";
import { CHAPTERS, type ChapterId } from "./chapters/types";
import ChapterView from "./components/ChapterView";

type AppPage = "home" | "chapter";

function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>("home");
  const [currentChapter, setCurrentChapter] = useState<ChapterId | null>(null);

  if (currentPage === "chapter" && currentChapter) {
    return (
      <ChapterView
        chapterId={currentChapter}
        onBack={() => {
          setCurrentPage("home");
          setCurrentChapter(null);
        }}
      />
    );
  }

  return (
    <main className="page-shell">
      <section className="home-hero">
        <div className="hero-content">
          <p className="eyebrow">Physics Textbook</p>
          <h1>📚 ฟิสิกส์มัธยมปลาย</h1>
          <p className="lead">
            บทเรียนฟิสิกส์ 8 บท พร้อมสูตร ตัวอย่างจากชีวิตจริง และ interactive
            calculators
          </p>
          <p className="lead-sub">สำหรับเด็ก ม.4 - ม.6 เข้าใจง่าย สนุก ✨</p>
        </div>

        <div className="home-stats">
          <div className="stat-item">
            <strong>8 Chapters</strong>
            <span>บทเรียนทั้งหมด</span>
          </div>
          <div className="stat-item">
            <strong>32 Lessons</strong>
            <span>บทเรียนละเอียด</span>
          </div>
          <div className="stat-item">
            <strong>80+ Examples</strong>
            <span>ตัวอย่างจริง</span>
          </div>
          <div className="stat-item">
            <strong>8 Calculators</strong>
            <span>เครื่องคิดเชื่อม</span>
          </div>
        </div>
      </section>

      <section className="chapters-section">
        <h2>เลือกบทเรียน 👇</h2>
        <div className="chapters-grid">
          {(Object.keys(CHAPTERS) as ChapterId[]).map((chapterId) => (
            <button
              key={chapterId}
              onClick={() => {
                setCurrentChapter(chapterId);
                setCurrentPage("chapter");
              }}
              className="chapter-card-button"
              style={
                {
                  "--color": CHAPTERS[chapterId].color,
                } as React.CSSProperties
              }
            >
              <span className="chapter-emoji">{CHAPTERS[chapterId].emoji}</span>
              <h3>{CHAPTERS[chapterId].title}</h3>
              <p>{CHAPTERS[chapterId].titleTh}</p>
              <span className="topic-count">
                {CHAPTERS[chapterId].topics.length} topics
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="features-section">
        <h2>✨ ลักษณะพิเศษ</h2>
        <div className="features-grid">
          <div className="feature">
            <span className="feature-icon">📖</span>
            <h4>Concept Lessons</h4>
            <p>บทเรียนละเอียดพร้อมสูตรและอธิบาย</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🧮</span>
            <h4>Interactive Calculators</h4>
            <p>คิดเลขเปลี่ยนค่า ดูผลทันที</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🌍</span>
            <h4>Real-World Examples</h4>
            <p>ตัวอย่างจากเครื่องบิน รถ ธรรมชาติ</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🎨</span>
            <h4>Colorful UI</h4>
            <p>สวยงาม modern design สำหรับเด็ก</p>
          </div>
        </div>
      </section>

      <section className="footer-section">
        <p>
          🎓 สร้างเพื่อการเรียนรู้สนุกๆ | Updated 2026 | Made with ❤️ for
          students
        </p>
      </section>
    </main>
  );
}

export default App;
