import React, { useEffect, useState } from 'react';
import { ConsolidationView } from './components/ConsolidationView';
import { PracticeView } from './components/PracticeView';
import { TestView } from './components/TestView';

type Mode = 'practice' | 'test' | 'consol';

const SCALE_STORAGE_KEY = 'ielts_1_2_text_scale';
const MIN_SCALE = 80;
const MAX_SCALE = 150;
const SCALE_STEP = 10;

function getInitialMode(): Mode {
  const hash = (window.location.hash || '').slice(1);
  if (hash === 'practice' || hash === 'test' || hash === 'consol') {
    return hash;
  }
  return 'practice';
}

function getInitialScale(): number {
  try {
    const saved = Number(window.localStorage.getItem(SCALE_STORAGE_KEY));
    if (saved >= MIN_SCALE && saved <= MAX_SCALE) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 100;
}

export default function App() {
  const [mode, setMode] = useState<Mode>(getInitialMode);
  const [textScale, setTextScale] = useState<number>(getInitialScale);
  const [mounted, setMounted] = useState<Record<Mode, boolean>>(() => {
    const initial = getInitialMode();
    return {
      practice: initial === 'practice',
      test: initial === 'test',
      consol: initial === 'consol',
    };
  });

  const updateScale = (next: number) => {
    const clamped = Math.max(MIN_SCALE, Math.min(MAX_SCALE, next));
    setTextScale(clamped);
    try {
      window.localStorage.setItem(SCALE_STORAGE_KEY, String(clamped));
    } catch {
      // Ignore storage access errors
    }
  };

  const selectMode = (next: Mode) => {
    setMode(next);
    setMounted((prev) => (prev[next] ? prev : { ...prev, [next]: true }));
    try {
      window.location.hash = next;
    } catch {
      // Ignore hash restrictions in sandboxed environments
    }
  };

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialMode();
      setMode(next);
      setMounted((prev) => (prev[next] ? prev : { ...prev, [next]: true }));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return (
    <div className="app-root">
      <div className="modebar">
        <h1>
          IELTS Reading Skill Focus – Passage 1.2 · Reducing electricity consumption on the
          Isle of Eigg
          <small>Chọn chế độ / Choose a mode</small>
        </h1>

        <div className="font-controls" role="group" aria-label="Text size">
          <button
            type="button"
            title="Giảm cỡ chữ / Decrease text size"
            aria-label="Decrease text size"
            disabled={textScale <= MIN_SCALE}
            onClick={() => updateScale(textScale - SCALE_STEP)}
          >
            A−
          </button>
          <button
            type="button"
            className="font-reset"
            title="Đặt lại cỡ chữ mặc định / Reset text size"
            aria-label={`Reset text size, currently ${textScale}%`}
            onClick={() => updateScale(100)}
          >
            {textScale}%
          </button>
          <button
            type="button"
            title="Tăng cỡ chữ / Increase text size"
            aria-label="Increase text size"
            disabled={textScale >= MAX_SCALE}
            onClick={() => updateScale(textScale + SCALE_STEP)}
          >
            A+
          </button>
        </div>

        <div className="modes">
          <button
            type="button"
            data-m="practice"
            className={mode === 'practice' ? 'active' : ''}
            onClick={() => selectMode('practice')}
          >
            Practice
            <small>Luyện tập · tips &amp; explanations</small>
          </button>
          <button
            type="button"
            data-m="test"
            className={mode === 'test' ? 'active' : ''}
            onClick={() => selectMode('test')}
          >
            Test
            <small>Thi thử · 20:00, no reveal</small>
          </button>
          <button
            type="button"
            data-m="consol"
            className={mode === 'consol' ? 'active' : ''}
            onClick={() => selectMode('consol')}
          >
            Consolidation
            <small>Củng cố · vocabulary &amp; activities</small>
          </button>
        </div>
      </div>

      <div
        className="stage"
        style={{ '--text-scale': textScale / 100 } as React.CSSProperties}
      >
        <div className={`mode-frame${mode === 'practice' ? ' on' : ''}`}>
          {mounted.practice && <PracticeView />}
        </div>
        <div className={`mode-frame${mode === 'test' ? ' on' : ''}`}>
          {mounted.test && <TestView />}
        </div>
        <div className={`mode-frame${mode === 'consol' ? ' on' : ''}`}>
          {mounted.consol && <ConsolidationView />}
        </div>
      </div>
    </div>
  );
}
