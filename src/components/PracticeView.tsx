import React, { useState } from 'react';
import {
  EXPLAIN,
  GROUP1_TIPS,
  GROUP2_TIPS,
  HINTS,
  isShortAnswerCorrect,
  SHORT_ANSWER_QUESTIONS,
  TFNG_QUESTIONS,
} from '../data/questionsData';
import { FloatingNotepad } from './FloatingNotepad';
import { PassagePane } from './PassagePane';

const TFNG_CHOICES: Array<'TRUE' | 'FALSE' | 'NOT GIVEN'> = [
  'TRUE',
  'FALSE',
  'NOT GIVEN',
];

export const PracticeView: React.FC = () => {
  const [mobilePane, setMobilePane] = useState<'passage' | 'questions'>('passage');
  const [notepadOpen, setNotepadOpen] = useState(false);

  const [shortAnswers, setShortAnswers] = useState<Record<number, string>>({});
  const [tfngAnswers, setTfngAnswers] = useState<Record<number, string>>({});
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const toggleHint = (qId: number) => {
    setOpenHints((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const handleCheck = () => {
    let correct = 0;
    SHORT_ANSWER_QUESTIONS.forEach((q) => {
      if (isShortAnswerCorrect(q, shortAnswers[q.id] || '')) {
        correct++;
      }
    });
    TFNG_QUESTIONS.forEach((q) => {
      if (tfngAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    setScore(correct);
    setChecked(true);
  };

  const handleReset = () => {
    setShortAnswers({});
    setTfngAnswers({});
    setOpenHints({});
    setChecked(false);
    setScore(0);
  };

  return (
    <div>
      <div className="masthead">
        <div className="kicker">IELTS READING · SKILL FOCUS · READING PASSAGE 1</div>
        <h1>Reducing electricity consumption on the Isle of Eigg</h1>
        <p className="sub">Trọng tâm kỹ năng làm bài Đọc — Passage 1, Câu 1–13</p>
        <div className="meta">
          <span>
            <span className="dot" />
            13 questions
          </span>
          <span>
            <span className="dot" />
            ~20 minutes
          </span>
          <span>
            <span className="dot" />
            2 dạng câu hỏi / 2 question types
          </span>
        </div>
      </div>

      <div className="mobile-toggle">
        <button
          type="button"
          className={mobilePane === 'passage' ? 'on' : ''}
          onClick={() => setMobilePane('passage')}
        >
          Bài đọc / Passage
        </button>
        <button
          type="button"
          className={mobilePane === 'questions' ? 'on' : ''}
          onClick={() => setMobilePane('questions')}
        >
          Câu hỏi / Questions
        </button>
      </div>

      <div className="shell">
        <PassagePane
          activeOnMobile={mobilePane === 'passage'}
          notepadOpen={notepadOpen}
          onToggleNotepad={() => setNotepadOpen((v) => !v)}
        />

        <section
          className={`pane questions${mobilePane === 'questions' ? ' active' : ''}`}
        >
          <div className="pane-head">Questions 1–13</div>
          <div className="pane-body">
            {/* Group 1: Questions 1–7 */}
            <div className="qgroup">
              <div className="qgroup-title">Questions 1–7</div>
              <div className="qgroup-instr">
                Answer the questions below. Choose{' '}
                <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> from the passage
                for each answer.
              </div>

              <div className="tip">
                <div className="tip-head">Tip strip — Questions 1–7</div>
                <ul>
                  {GROUP1_TIPS.map((t, idx) => (
                    <li key={idx}>
                      <span className="en">{t.en}</span>
                      <span className="vi">{t.vi}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {SHORT_ANSWER_QUESTIONS.map((q) => {
                const rawVal = shortAnswers[q.id] || '';
                const hasAnswer = rawVal.trim().length > 0;
                const isRight = checked && isShortAnswerCorrect(q, rawVal);
                const cardClass = checked
                  ? hasAnswer
                    ? isRight
                      ? 'question correct'
                      : 'question incorrect'
                    : 'question'
                  : 'question';
                const inputClass = checked
                  ? hasAnswer
                    ? isRight
                      ? 'inline-text correct-select'
                      : 'inline-text incorrect-select'
                    : 'inline-text'
                  : 'inline-text';
                const info = EXPLAIN[q.id];
                const hint = HINTS[q.id];

                return (
                  <div className={cardClass} key={q.id}>
                    <div className="qtext">
                      <span className="qnum">{q.id}</span>
                      <span className="txt short-answer">
                        {q.text}
                        <br />
                        <input
                          type="text"
                          className={inputClass}
                          aria-label={`Question ${q.id}`}
                          autoComplete="off"
                          autoCorrect="off"
                          autoCapitalize="off"
                          spellCheck={false}
                          value={rawVal}
                          onChange={(e) =>
                            setShortAnswers((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                        />
                      </span>
                    </div>

                    {hint && (
                      <>
                        <button
                          type="button"
                          className="hint-btn"
                          aria-expanded={Boolean(openHints[q.id])}
                          onClick={() => toggleHint(q.id)}
                        >
                          💡 Hint / Gợi ý
                        </button>
                        {openHints[q.id] && (
                          <div className="hint-box">
                            <strong>Hint / Gợi ý:</strong> {hint.en}
                            <span className="vi">{hint.vi}</span>
                          </div>
                        )}
                      </>
                    )}

                    {checked && info && (
                      <div className="explain">
                        <div className={`verdict ${isRight ? 'right' : 'wrong'}`}>
                          {hasAnswer
                            ? isRight
                              ? '✓ Correct'
                              : `✗ Incorrect — correct answer: ${q.canonicalAnswer}`
                            : `Chưa trả lời / Not answered — correct answer: ${q.canonicalAnswer}`}
                        </div>
                        <div className="loc">{info.loc}</div>
                        <div>{info.en}</div>
                        <div className="vi-exp">{info.vi}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Group 2: Questions 8–13 */}
            <div className="qgroup">
              <div className="qgroup-title">Questions 8–13</div>
              <div className="qgroup-instr">
                Do the following statements agree with the information given in Reading
                Passage 1?
                <br />
                <strong>TRUE</strong> if the statement agrees with the information
                <br />
                <strong>FALSE</strong> if the statement contradicts the information
                <br />
                <strong>NOT GIVEN</strong> if there is no information on this
              </div>

              <div className="tip">
                <div className="tip-head">Tip strip — Questions 8–13</div>
                <ul>
                  {GROUP2_TIPS.map((t, idx) => (
                    <li key={idx}>
                      <span className="en">{t.en}</span>
                      <span className="vi">{t.vi}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {TFNG_QUESTIONS.map((q) => {
                const given = tfngAnswers[q.id] || '';
                const hasAnswer = given.length > 0;
                const isRight = checked && given === q.correctAnswer;
                const cardClass = checked
                  ? hasAnswer
                    ? isRight
                      ? 'question correct'
                      : 'question incorrect'
                    : 'question'
                  : 'question';
                const info = EXPLAIN[q.id];
                const hint = HINTS[q.id];

                return (
                  <div className={cardClass} key={q.id}>
                    <div className="qtext">
                      <span className="qnum">{q.id}</span>
                      <span className="txt">{q.text}</span>
                    </div>

                    <div className="tfng">
                      {TFNG_CHOICES.map((choice) => (
                        <label key={choice}>
                          <input
                            type="radio"
                            name={`practice-q${q.id}`}
                            value={choice}
                            checked={given === choice}
                            onChange={() =>
                              setTfngAnswers((prev) => ({ ...prev, [q.id]: choice }))
                            }
                          />
                          {choice}
                        </label>
                      ))}
                    </div>

                    {hint && (
                      <>
                        <button
                          type="button"
                          className="hint-btn"
                          aria-expanded={Boolean(openHints[q.id])}
                          onClick={() => toggleHint(q.id)}
                        >
                          💡 Hint / Gợi ý
                        </button>
                        {openHints[q.id] && (
                          <div className="hint-box">
                            <strong>Hint / Gợi ý:</strong> {hint.en}
                            <span className="vi">{hint.vi}</span>
                          </div>
                        )}
                      </>
                    )}

                    {checked && info && (
                      <div className="explain">
                        <div className={`verdict ${isRight ? 'right' : 'wrong'}`}>
                          {hasAnswer
                            ? isRight
                              ? '✓ Correct'
                              : `✗ Incorrect — correct answer: ${q.correctAnswer}`
                            : `Chưa trả lời / Not answered — correct answer: ${q.correctAnswer}`}
                        </div>
                        <div className="loc">{info.loc}</div>
                        <div>{info.en}</div>
                        <div className="vi-exp">{info.vi}</div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {checked && (
            <div className="score-banner">
              <span className="num">
                {score}/{SHORT_ANSWER_QUESTIONS.length + TFNG_QUESTIONS.length}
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
        </section>
      </div>

      <footer className="page-footer">
        IELTS Reading Skill Focus — Reading Passage 1 · Chế độ luyện tập / Practice mode
      </footer>

      <FloatingNotepad open={notepadOpen} onClose={() => setNotepadOpen(false)} />
    </div>
  );
};
