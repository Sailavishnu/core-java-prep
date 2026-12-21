import { useEffect, useMemo, useState } from 'react';
import { topics } from './data/topics';
import './App.css';

const STORAGE_KEY = 'java-study-completed-topics';

function loadCompletedTopics() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return {};
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function DiagramSvg({ diagram }) {
  const nodes = diagram.nodes ?? [];
  const boxWidth = 172;
  const boxHeight = 48;
  const gap = 24;
  const padX = 16;
  const topY = 40;
  const totalWidth = Math.max(
    460,
    padX * 2 + nodes.length * boxWidth + Math.max(0, nodes.length - 1) * gap,
  );

  return (
    <div className="diagram-box">
      <svg
        width="100%"
        viewBox={`0 0 ${totalWidth} 112`}
        role="img"
        aria-label={diagram.title}
        style={{ maxWidth: `${totalWidth}px`, display: 'block' }}
      >
        <defs>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#57606a" />
          </marker>
        </defs>
        <text x={padX} y="22" fontSize="13" fontWeight="600" fill="#1f2328">
          {diagram.title}
        </text>
        {nodes.map((label, index) => {
          const x = padX + index * (boxWidth + gap);
          const textLines = label.split(' -> ');
          return (
            <g key={label}>
              <rect
                x={x}
                y={topY}
                width={boxWidth}
                height={boxHeight}
                rx="4"
                fill="#f6f8fa"
                stroke="#8c959f"
              />
              {textLines.length === 1 ? (
                <text
                  x={x + boxWidth / 2}
                  y={topY + boxHeight / 2 + 4}
                  fontSize="11"
                  textAnchor="middle"
                  fill="#1f2328"
                >
                  {label}
                </text>
              ) : (
                textLines.map((line, i) => (
                  <text
                    key={line}
                    x={x + boxWidth / 2}
                    y={topY + 18 + i * 16}
                    fontSize="11"
                    textAnchor="middle"
                    fill="#1f2328"
                  >
                    {line}
                  </text>
                ))
              )}
              {diagram.showArrows !== false && index < nodes.length - 1 && (
                <line
                  x1={x + boxWidth + 2}
                  y1={topY + boxHeight / 2}
                  x2={x + boxWidth + gap - 4}
                  y2={topY + boxHeight / 2}
                  stroke="#57606a"
                  strokeWidth="1.5"
                  markerEnd="url(#arrow)"
                />
              )}
            </g>
          );
        })}
      </svg>
      <p className="diagram-caption">{diagram.caption}</p>
    </div>
  );
}

function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-wrapper">
      <div className="code-toolbar">
        <span>Java</span>
        <button type="button" className="copy-button" onClick={handleCopy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function App() {
  const [selectedId, setSelectedId] = useState(topics[0].id);
  const [searchQuery, setSearchQuery] = useState('');
  const [completed, setCompleted] = useState(loadCompletedTopics);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
    } catch {
      // Ignore storage quota/privacy errors
    }
  }, [completed]);

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.quickRevision.some((line) => line.toLowerCase().includes(q)),
    );
  }, [searchQuery]);

  const activeTopic =
    topics.find((topic) => topic.id === selectedId) ?? topics[0];

  const doneCount = topics.filter((t) => Boolean(completed[t.id])).length;

  function toggleDone(topicId) {
    setCompleted((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }));
  }

  return (
    <div className="app-layout">
      <aside className="sidebar" aria-label="Java topics">
        <h2 className="sidebar-title">Core Java &amp; SE 21</h2>
        <p className="sidebar-progress">
          Progress: {doneCount} / {topics.length} done
        </p>

        <input
          type="search"
          className="search-input"
          placeholder="Search topics..."
          aria-label="Filter sidebar topics"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        {filteredTopics.length === 0 ? (
          <p className="no-results">No topics match "{searchQuery}".</p>
        ) : (
          <ul className="topic-list">
            {filteredTopics.map((topic) => {
              const isActive = topic.id === activeTopic.id;
              const isDone = Boolean(completed[topic.id]);
              return (
                <li
                  key={topic.id}
                  className={`topic-item${isActive ? ' active' : ''}${
                    isDone ? ' done' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    className="topic-checkbox"
                    checked={isDone}
                    onChange={() => toggleDone(topic.id)}
                    aria-label={`Mark ${topic.title} as done`}
                  />
                  <button
                    type="button"
                    className="topic-button"
                    onClick={() => setSelectedId(topic.id)}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {topic.title}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </aside>

      <main className="main-panel">
        <header className="topic-header">
          <h1>{activeTopic.title}</h1>
          <label className="mark-done-label">
            <input
              type="checkbox"
              checked={Boolean(completed[activeTopic.id])}
              onChange={() => toggleDone(activeTopic.id)}
            />
            Mark as done
          </label>
        </header>

        <section className="topic-section">
          <h2>Concept</h2>
          {activeTopic.concept.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </section>

        <section className="topic-section">
          <h2>Why it matters</h2>
          <p>{activeTopic.whyItMatters}</p>
        </section>

        <section className="topic-section">
          <h2>Diagram</h2>
          <DiagramSvg diagram={activeTopic.diagram} />
        </section>

        <section className="topic-section">
          <h2>Example</h2>
          <CodeBlock key={activeTopic.id} code={activeTopic.exampleCode} />
        </section>

        <section className="topic-section">
          <h2>Output</h2>
          <pre className="output-block">
            <code>{activeTopic.output}</code>
          </pre>
          <p>{activeTopic.outputExplanation}</p>
        </section>

        <section className="topic-section">
          <h2>Syntax summary</h2>
          <table className="syntax-table">
            <thead>
              <tr>
                <th>Keyword / Construct</th>
                <th>Rule</th>
              </tr>
            </thead>
            <tbody>
              {activeTopic.syntaxSummary.map((row) => (
                <tr key={row.keyword}>
                  <td>
                    <code>{row.keyword}</code>
                  </td>
                  <td>{row.rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="topic-section">
          <h2>Common mistakes</h2>
          <ul className="plain-list">
            {activeTopic.commonMistakes.map((mistake) => (
              <li key={mistake}>{mistake}</li>
            ))}
          </ul>
        </section>

        <section className="topic-section">
          <h2>Interview questions</h2>
          <div className="qa-list">
            {activeTopic.interviewQuestions.map((qa) => (
              <details key={qa.question} className="qa-item">
                <summary>{qa.question}</summary>
                <p>{qa.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="topic-section">
          <h2>Quick revision</h2>
          <ul className="plain-list">
            {activeTopic.quickRevision.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
