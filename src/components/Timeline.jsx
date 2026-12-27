import { NoteIcon } from "./Icons.jsx";
import { K, du, fm } from "../utils.js";

// 눈금은 30분 간격이지만, 블록을 정확한 시간에 놓기 위해 내부 칸은 5분 단위로 나눈다.
// grid-row 는 정수만 받으므로 5분 단위가 아닌 시간은 가장 가까운 칸에 맞춘다.
const STEP = 5, PER = 30 / STEP;

export default function Timeline({ list, memos, editing, highlight, onSelect, onNumber }) {
  const s0 = Math.floor(Math.min(...list.map((x) => x.st)) / 30) * 30;
  const s1 = Math.ceil(Math.max(...list.map((x) => x.en)) / 30) * 30;
  const rows = (s1 - s0) / 30;

  const cells = [];
  for (let r = 0; r < rows; r++) {
    const m = s0 + r * 30, hr = m % 60 === 0;
    const gridRow = `${r * PER + 1} / span ${PER}`;
    cells.push(
      <div key={"r" + r} className={"rc" + (hr ? " hr" : "")} style={{ gridRow }}>{fm(m)}</div>,
      <div key={"l" + r} className={"lc" + (hr ? " hr" : "")} style={{ gridRow }} />
    );
  }

  return (
    <div className={"tl" + (editing ? " editing" : "")}>
      {cells}
      {list.map((it, j) => {
        const a = Math.round((it.st - s0) / STEP) + 1;
        const b = Math.max(a + 1, Math.round((it.en - s0) / STEP) + 1);
        const memo = memos[it.key];
        return (
          <button
            key={it.key}
            data-blk={j}
            className={"blk" + (it.k ? " k-" + it.k : "") + (highlight === j ? " hl" : "")}
            style={{ gridRow: `${a} / ${b}` }}
            aria-label={`${fm(it.st)}부터 ${fm(it.en)}까지 ${it.n}`}
            onClick={(e) => {
              const num = e.target.closest(".no i");
              if (num && !editing) return onNumber(num.dataset.k);
              onSelect(it);
            }}
          >
            <div className="bt">
              {it.nums.length > 0 && (
                <span className="no">
                  {it.nums.map((x) => (
                    <i key={x.k} className={x.v === "H" ? "h" : ""} data-k={x.k}>{x.v}</i>
                  ))}
                </span>
              )}
              <span className="nm">{it.n}</span>
            </div>
            {it.s && <div className="bs">{it.s}</div>}
            {memo && (
              <div className="bmemo">
                <span className="mk"><NoteIcon /></span>
                <span>{memo}</span>
              </div>
            )}
            {it.en - it.st >= 90 && (
              <div className="bm">
                <span className="tg">{it.k ? K[it.k] : ""}</span>
                <span>{du(it.en - it.st)}</span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}
