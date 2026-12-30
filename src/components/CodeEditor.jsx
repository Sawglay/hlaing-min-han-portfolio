import { useEffect, useState } from "react";

const lines = [
  [["keyword", "const"], ["plain", " profile = "], ["punct", "{"]],
  [["plain", "  name: "], ["string", '"Hlaing Min Han"'], ["punct", ","]],
  [["plain", "  role: "], ["string", '"Full-stack dev"'], ["punct", ","]],
  [["plain", "  stack: "], ["punct", "["], ["string", '"JS", "Python",']],
  [["string", '          "Java"'], ["punct", "]"]],
  [["punct", "};"]]
];
const source = lines.map(line => line.map(([, value]) => value).join("")).join("\n");

export default function CodeEditor({ animate }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1000px)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    let pos = 0;
    // Move the caret backwards one character at a time before retyping.
    function erase() {
      if (pos === 0) {
        timer = setTimeout(tick, 550);
        return;
      }
      const char = source[--pos];
      setCount(pos);
      timer = setTimeout(erase, char === "\n" ? 100 : 19 + (pos * 7 % 19));
    }
    function tick() {
      if (pos >= source.length) {
        timer = setTimeout(erase, 3000);
        return;
      }
      const char = source[pos++];
      setCount(pos);
      const delay = char === "\n" ? 175 : /[,:;{}]/.test(char) ? 95 : 38 + (pos * 13 % 34);
      timer = setTimeout(tick, delay);
    }
    function sync() {
      clearTimeout(timer);
      if (!desktop.matches || reduced.matches || !animate || document.hidden) {
        setCount(source.length);
        return;
      }
      pos = 0;
      setCount(0);
      timer = setTimeout(tick, 1750);
    }
    sync();
    desktop.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      clearTimeout(timer);
      desktop.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [animate]);
  let offset = 0;
  const currentLine = source.slice(0, count).split("\n").length;
  const currentColumn = source.slice(0, count).split("\n").at(-1).length + 1;
  return (
    <div className="profile-code-editor" role="img" aria-label="JavaScript code editor showing Hlaing Min Han's developer profile">
      <div className="profile-code-bar" aria-hidden="true">
        <span className="profile-code-controls"><i /><i /><i /></span>
        <span className="profile-code-tab"><b>JS</b> profile.js</span>
        <span className="profile-code-language">JavaScript</span>
      </div>
      <div className="profile-code-body" aria-hidden="true">
        {lines.map((tokens, index) => {
          const start = offset;
          const length = tokens.reduce((sum, [, value]) => sum + value.length, 0);
          offset += length + 1;
          let remaining = Math.max(0, count - start);
          return (
            <div className={`profile-code-row ${currentLine === index + 1 ? "active" : ""}`} key={index}>
              <span className="profile-code-number">{index + 1}</span>
              <code>{tokens.map(([kind, value], i) => {
                const visible = value.slice(0, remaining);
                remaining = Math.max(0, remaining - value.length);
                return <span className={`code-${kind}`} key={i}>{visible}</span>;
              })}{currentLine === index + 1 && <span className="profile-code-caret" />}</code>
            </div>
          );
        })}
      </div>
      <div className="profile-code-status" aria-hidden="true">Ln {currentLine}, Col {currentColumn}<span>UTF-8</span></div>
    </div>
  );
}
