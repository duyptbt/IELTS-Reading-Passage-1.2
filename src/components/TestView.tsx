import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  isShortAnswerCorrect,
  SHORT_ANSWER_QUESTIONS,
  TFNG_QUESTIONS,
} from '../data/questionsData';
import { FloatingNotepad } from './FloatingNotepad';
import { PassagePane } from './PassagePane';

const TOTAL_SECONDS = 20 * 60;
const TFNG_CHOICES: Array<'TRUE' | 'FALSE' | 'NOT GIVEN'> = [
  'TRUE',
  'FALSE',
  'NOT GIVEN',
];

export const TestView: React.FC = () => {
  const [mobilePane, setMobilePane] = useState<'passage' | 'questions'>('passage');
  const [notepadOpen, setNotepadOpen] = useState(false);

  const [shortAnswers, setShortAnswers] = useState<Record<number, string>>({});
  const [tfngAnswers, setTfngAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);

  const shortRef = useRef(shortAnswers);
  const tfngRef = useRef(tfngAnswers);
  const submittedRef = useRef(submitted);

  shortRef.current = shortAnswers;
  tfngRef.current = tfngAnswers;
  submittedRef.current = submitted;

  const submitTest = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    let correct = 0;
    SHORT_ANSWER_QUESTIONS.forEach((q) => {
      if (isShortAnswerCorrect(q, shortRef.current[q.id] || '')) {
        correct++;
      }
    });
    TFNG_QUESTIONS.forEach((q) => {
      if (tfngRef.current[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    setScore(correct);
    setSubmitted(true);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (submittedRef.current) {
        window.clearInterval(interval);
        return;
      }
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [submitTest]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = String(secondsLeft % 60).padStart(2, '0');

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
          <div className="pane-head">
            <span>Questions 1–13</span>
            <span className={`exam-timer${secondsLeft <= 60 ? ' warning' : ''}`}>
              ⏱ {mins}:{secs}
            </span>
          </div>
          <div className="pane-body">
            {/* Group 1: Questions 1–7 */}
            <div className="qgroup">
              <div className="qgroup-title">Questions 1–7</div>
              <div className="qgroup-instr">
                Answer the questions below. Choose{' '}
                <strong>NO MORE THAN TWO WORDS AND/OR A NUMBER</strong> from the passage
                for each answer.
              </div>

              {SHORT_ANSWER_QUESTIONS.map((q) => (
                <div className="question" key={q.id}>
                  <div className="qtext">
                    <span className="qnum">{q.id}</span>
                    <span className="txt short-answer">
                      {q.text}
                      <br />
                      <input
                        type="text"
                        className="inline-text"
                        aria-label={`Question ${q.id}`}
                        autoComplete="off"
                        autoCorrect="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        disabled={submitted}
                        value={shortAnswers[q.id] || ''}
                        onChange={(e) =>
                          setShortAnswers((prev) => ({
                            ...prev,
                            [q.id]: e.target.value,
                          }))
                        }
                      />
                    </span>
                  </div>
                </div>
              ))}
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

              {TFNG_QUESTIONS.map((q) => {
                const given = tfngAnswers[q.id] || '';
                return (
                  <div className="question" key={q.id}>
                    <div className="qtext">
                      <span className="qnum">{q.id}</span>
                      <span className="txt">{q.text}</span>
                    </div>

                    <div className="tfng">
                      {TFNG_CHOICES.map((choice) => (
                        <label key={choice}>
                          <input
                            type="radio"
                            name={`test-q${q.id}`}
                            value={choice}
                            disabled={submitted}
                            checked={given === choice}
                            onChange={() =>
                              setTfngAnswers((prev) => ({ ...prev, [q.id]: choice }))
                            }
                          />
                          {choice}
                        </label>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {submitted && (
            <div className="score-banner">
              <span className="num">
                {score}/{SHORT_ANSWER_QUESTIONS.length + TFNG_QUESTIONS.length}
              </span>
              <div className="lbl">Đã nộp bài / Test submitted</div>
            </div>
          )}

          <div className="controls">
            <button
              type="button"
              className="primary"
              disabled={submitted}
              onClick={submitTest}
            >
              {submitted ? 'Đã nộp bài / Submitted' : 'Nộp bài / Submit test'}
            </button>
            <button type="button" className="ghost" disabled>
              Làm lại / Reset
            </button>
          </div>
        </section>
      </div>

      <footer className="page-footer">
        IELTS Reading Skill Focus — Reading Passage 1 · Không hiển thị đáp án / No answer
        reveal
      </footer>

      <FloatingNotepad open={notepadOpen} onClose={() => setNotepadOpen(false)} />
    </div>
  );
};
