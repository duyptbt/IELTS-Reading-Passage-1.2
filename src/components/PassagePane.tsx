import React, { memo, useRef, useState } from 'react';
import passageData from '../data/passageExtracted.json';

interface PassagePaneProps {
  activeOnMobile: boolean;
  notepadOpen: boolean;
  onToggleNotepad: () => void;
}

const StaticPassageContent = memo(function StaticPassageContent() {
  return (
    <>
      <h2>{passageData.title}</h2>
      {passageData.sections.map((section) => (
        <React.Fragment key={section.heading}>
          <h3 className="section-heading">{section.heading}</h3>
          {section.paragraphs.map((para) => (
            <React.Fragment key={para.num}>
              <span className="para-tag">Paragraph {para.num}</span>
              <p>{para.text}</p>
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </>
  );
});

function getTextNodesInRange(range: Range): Text[] {
  const nodes: Text[] = [];
  if (range.commonAncestorContainer.nodeType === Node.TEXT_NODE) {
    nodes.push(range.commonAncestorContainer as Text);
  } else {
    const walker = document.createTreeWalker(
      range.commonAncestorContainer,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          return range.intersectsNode(node)
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_REJECT;
        },
      }
    );
    let node: Node | null;
    while ((node = walker.nextNode())) {
      nodes.push(node as Text);
    }
  }

  return nodes.map((node) => {
    let target = node;
    const start = target === range.startContainer ? range.startOffset : 0;
    const end = target === range.endContainer ? range.endOffset : target.length;
    if (end < target.length) target.splitText(end);
    if (start > 0) target = target.splitText(start);
    return target;
  });
}

function wrapNodeInHighlight(node: Text) {
  if (!node.parentNode) return;
  if (node.textContent?.trim() === '') return;
  const parent = node.parentNode as HTMLElement;
  if (parent.tagName === 'MARK' && parent.classList.contains('user-hl')) return;
  if (parent.classList?.contains('para-tag')) return;
  const mark = document.createElement('mark');
  mark.className = 'user-hl';
  mark.title = 'Bấm để bỏ highlight / Click to remove';
  parent.insertBefore(mark, node);
  mark.appendChild(node);
}

export const PassagePane: React.FC<PassagePaneProps> = ({
  activeOnMobile,
  notepadOpen,
  onToggleNotepad,
}) => {
  const bodyRef = useRef<HTMLDivElement>(null);
  const [hlActive, setHlActive] = useState(false);

  const handleMouseUp = () => {
    if (!hlActive || !bodyRef.current) return;
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount || sel.isCollapsed) return;
    const range = sel.getRangeAt(0);
    if (!bodyRef.current.contains(range.commonAncestorContainer)) return;
    const nodes = getTextNodesInRange(range);
    nodes.forEach(wrapNodeInHighlight);
    sel.removeAllRanges();
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const mark = (e.target as HTMLElement).closest('mark.user-hl');
    if (mark && mark.parentNode) {
      const parent = mark.parentNode;
      while (mark.firstChild) {
        parent.insertBefore(mark.firstChild, mark);
      }
      parent.removeChild(mark);
      parent.normalize();
    }
  };

  const handleClearHighlights = () => {
    if (!bodyRef.current) return;
    bodyRef.current.querySelectorAll('mark.user-hl').forEach((mark) => {
      const parent = mark.parentNode;
      if (!parent) return;
      while (mark.firstChild) {
        parent.insertBefore(mark.firstChild, mark);
      }
      parent.removeChild(mark);
      parent.normalize();
    });
  };

  return (
    <section className={`pane passage${activeOnMobile ? ' active' : ''}`}>
      <div className="pane-head">
        <span>Reading Passage 1</span>
        <div className="passage-toolbar">
          <button
            type="button"
            className={`tool-btn${hlActive ? ' active' : ''}`}
            onClick={() => setHlActive((v) => !v)}
          >
            <span className="swatch" />
            Highlighter
          </button>
          <button
            type="button"
            className="tool-btn"
            onClick={handleClearHighlights}
          >
            Clear
          </button>
          <button
            type="button"
            className={`tool-btn${notepadOpen ? ' active' : ''}`}
            onClick={onToggleNotepad}
          >
            Notepad
          </button>
        </div>
      </div>
      <div
        ref={bodyRef}
        className={`pane-body passage passage-body${hlActive ? ' hl-mode' : ''}`}
        onMouseUp={handleMouseUp}
        onClick={handleClick}
      >
        <StaticPassageContent />
      </div>
    </section>
  );
};
