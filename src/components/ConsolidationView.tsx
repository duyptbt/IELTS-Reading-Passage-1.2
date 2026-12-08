import React, { useRef, useState } from 'react';
import {
  CONTEXT_MCQ_ITEMS,
  GAP_FILL_ITEMS,
  GAP_FILL_OPTIONS,
  MATCHING_ITEMS,
  MATCHING_OPTIONS,
  VOCAB_ITEMS,
} from '../data/consolidationData';

export const ConsolidationView: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<'vocab' | 'activities'>('vocab');
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const totalItems =
    MATCHING_ITEMS.length + GAP_FILL_ITEMS.length + CONTEXT_MCQ_ITEMS.length;

  const setAnswer = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleCheck = () => {
    let correct = 0;
    MATCHING_ITEMS.forEach((item) => {
      if (answers[item.id] === item.answer) correct++;
    });
    GAP_FILL_ITEMS.forEach((item) => {
      if (answers[item.id] === item.answer) correct++;
    });
    CONTEXT_MCQ_ITEMS.forEach((item) => {
      if (answers[item.id] === item.answer) correct++;
    });
    setScore(correct);
    setChecked(true);
  };

  const handleReset = () => {
    setAnswers({});
    setChecked(false);
    setScore(0);
  };

  const switchTab = (tab: 'vocab' | 'activities') => {
    setActiveTab(tab);
    const scrollHost = containerRef.current?.closest('.mode-frame');
    if (scrollHost) {
      scrollHost.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderExplain = (
    given: string | undefined,
    correct: string,
    explainEn: string,
    explainVi: string
  ) => {
    if (!checked) return null;
    const hasGiven = Boolean(given);
    const isRight = given === correct;
    const verdictText = hasGiven
      ? isRight
        ? '✓ Correct'
        : `✗ Incorrect — correct answer: ${correct}`
      : `Chưa trả lời / Not answered — correct answer: ${correct}`;

    return (
      <div className="explain">
        <div className={`verdict ${isRight ? 'right' : 'wrong'}`}>{verdictText}</div>
        <div>{explainEn}</div>
        <div className="vi-exp">{explainVi}</div>
      </div>
    );
  };

  const itemClassName = (id: string, correct: string) => {
    if (!checked || !answers[id]) return 'item';
    return answers[id] === correct ? 'item correct' : 'item incorrect';
  };

  return (
    <div ref={containerRef} className="consol-mode">
      <div className="masthead">
        <div className="kicker">IELTS READING · CONSOLIDATION · READING PASSAGE 1.2</div>
        <h1>Reducing electricity consumption on the Isle of Eigg</h1>
        <p className="sub">Củng cố từ vựng &amp; cụm từ — Vocabulary consolidation</p>
        <div className="meta">
          <span>
            <span className="dot" />
            {VOCAB_ITEMS.length} từ vựng &amp; cụm từ / vocabulary items
          </span>
          <span>
            <span className="dot" />
            3 hoạt động / activities
          </span>
        </div>
      </div>

      <div className="tabs">
        <button
          type="button"
          className={`tab-btn${activeTab === 'vocab' ? ' active' : ''}`}
          onClick={() => switchTab('vocab')}
        >
          Key Vocabulary &amp; Phrases
        </button>
        <button
          type="button"
          className={`tab-btn${activeTab === 'activities' ? ' active' : ''}`}
          onClick={() => switchTab('activities')}
        >
          Activities
        </button>
      </div>

      <div className="wrap">
        {activeTab === 'vocab' ? (
          <div className="section">
            <div className="section-title">Key Vocabulary &amp; Phrases</div>
            <p className="section-sub">
              Từ vựng và cụm từ hữu ích được chọn lọc từ bài đọc
            </p>
            <div className="vocab-grid">
              {VOCAB_ITEMS.map((item) => (
                <div className="vocab-card" key={item.term}>
                  <span className="term">{item.term}</span>
                  <span className="pos">{item.pos}</span>
                  <div className="meaning-en">{item.meaningEn}</div>
                  <div className="meaning-vi">{item.meaningVi}</div>
                  <div className="quote">{item.quote}</div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="section">
            <div className="section-title">Activities</div>
            <p className="section-sub">
              Hoạt động luyện tập để củng cố từ vựng và cụm từ vừa học
            </p>

            {/* Activity 1 — Vocabulary Matching */}
            <div className="activity">
              <div className="activity-title">Activity 1 — Vocabulary Matching</div>
              <div className="activity-instr">
                Match each word/phrase to its correct meaning, A–H.
              </div>
              <div className="options-bank">
                {MATCHING_OPTIONS.map((opt) => (
                  <div key={opt.letter}>
                    <strong>{opt.letter}</strong> {opt.text}
                  </div>
                ))}
              </div>
              {MATCHING_ITEMS.map((item) => (
                <div className={itemClassName(item.id, item.answer)} key={item.id}>
                  <div className="item-row">
                    <span className="item-num">{item.num}</span>
                    <span className="item-text">
                      <strong>{item.term}</strong> —{' '}
                      <select
                        className="pick inline"
                        aria-label={`Answer ${item.num}`}
                        value={answers[item.id] || ''}
                        onChange={(e) => setAnswer(item.id, e.target.value)}
                      >
                        <option value="">…</option>
                        {MATCHING_OPTIONS.map((opt) => (
                          <option key={opt.letter} value={opt.letter}>
                            {opt.letter}
                          </option>
                        ))}
                      </select>
                    </span>
                  </div>
                  {renderExplain(
                    answers[item.id],
                    item.answer,
                    item.explainEn,
                    item.explainVi
                  )}
                </div>
              ))}
            </div>

            {/* Activity 2 — Gap Fill */}
            <div className="activity">
              <div className="activity-title">Activity 2 — Gap Fill</div>
              <div className="activity-instr">
                Complete each new sentence with the correct word/phrase from the box.
              </div>
              <div className="options-bank">
                {GAP_FILL_OPTIONS.map((opt) => (
                  <div key={opt.letter}>
                    <strong>{opt.letter}</strong> {opt.text}
                  </div>
                ))}
              </div>
              {GAP_FILL_ITEMS.map((item) => (
                <div className={itemClassName(item.id, item.answer)} key={item.id}>
                  <div className="item-row">
                    <span className="item-num">{item.num}</span>
                    <span className="item-text">
                      {item.before}
                      <select
                        className="pick inline"
                        aria-label={`Gap fill ${item.num}`}
                        value={answers[item.id] || ''}
                        onChange={(e) => setAnswer(item.id, e.target.value)}
                      >
                        <option value="">…</option>
                        {GAP_FILL_OPTIONS.map((opt) => (
                          <option key={opt.letter} value={opt.letter}>
                            {opt.letter}
                          </option>
                        ))}
                      </select>
                      {item.after}
                    </span>
                  </div>
                  {renderExplain(
                    answers[item.id],
                    item.answer,
                    item.explainEn,
                    item.explainVi
                  )}
                </div>
              ))}
            </div>

            {/* Activity 3 — Vocabulary in Context */}
            <div className="activity">
              <div className="activity-title">Activity 3 — Vocabulary in Context</div>
              <div className="activity-instr">
                Choose the correct option, A, B, C or D. (Uses the new words and phrases
                from the Key Vocabulary tab.)
              </div>
              {CONTEXT_MCQ_ITEMS.map((item) => (
                <div className={itemClassName(item.id, item.answer)} key={item.id}>
                  <div className="item-row">
                    <span className="item-num">{item.num}</span>
                    <span className="item-text">{item.prompt}</span>
                  </div>
                  <div className="opts">
                    {item.options.map((opt) => (
                      <label key={opt.letter}>
                        <input
                          type="radio"
                          name={`consol-${item.id}`}
                          value={opt.letter}
                          checked={answers[item.id] === opt.letter}
                          onChange={() => setAnswer(item.id, opt.letter)}
                        />
                        {opt.letter}&nbsp; {opt.text}
                      </label>
                    ))}
                  </div>
                  {renderExplain(
                    answers[item.id],
                    item.answer,
                    item.explainEn,
                    item.explainVi
                  )}
                </div>
              ))}
            </div>

            {checked && (
              <div className="score-banner">
                <span className="num">
                  {score}/{totalItems}
                </span>
                <div className="lbl">Kết quả / Your score</div>
              </div>
            )}

            <div className="controls">
              <button type="button" className="primary" onClick={handleCheck}>
                Kiểm tra đáp án / Check answers
              </button>
              <button type="button" className="ghost" onClick={handleReset}>
                Làm lại / Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <footer className="page-footer">
        IELTS Reading Consolidation — Reading Passage 1.2 · Reducing electricity
        consumption on the Isle of Eigg
      </footer>
    </div>
  );
};
