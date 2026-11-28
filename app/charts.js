// CaribStats charts: hand-drawn SVG, no library. Every chart is built from
// the same data the tables show, so a bar and its row can never disagree.

const NS = "http://www.w3.org/2000/svg";

function el(tag, attrs, text) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) n.setAttribute(k, v);
  if (text !== undefined && text !== null) n.textContent = text;
  return n;
}

// Horizontal ranked bars. rows: [{label, value, display, highlight}].
// Values must already be numbers; missing values are filtered by callers.
export function barChart(rows, opts) {
  const o = Object.assign({ width: 760, rowH: 34, barColor: "#0a2e4d", hiColor: "#e4572e" }, opts || {});
  const max = Math.max(...rows.map((r) => r.value));
  const labelW = 190;
  const valueW = 92;
  const height = rows.length * o.rowH + 8;
  const svg = el("svg", { viewBox: `0 0 ${o.width} ${height}`, role: "img",
    "aria-label": o.label || "Bar chart" });
  rows.forEach((r, i) => {
    const y = 8 + i * o.rowH;
    const bw = Math.max(2, ((o.width - labelW - valueW - 16) * r.value) / max);
    svg.appendChild(el("text", { x: 0, y: y + 17, class: "bar-label" }, r.label));
    svg.appendChild(el("rect", {
      x: labelW, y: y + 3, width: bw, height: 20, rx: 3,
      fill: r.highlight ? o.hiColor : o.barColor,
    }));
    svg.appendChild(el("text", { x: labelW + bw + 8, y: y + 17, class: "bar-value" }, r.display));
  });
  return svg;
}

// Line chart of a value over years. points: [{year, value}] with gaps
// allowed (a null value breaks the line and is shown as a gap, never as 0).
export function trendChart(points, opts) {
  const o = Object.assign({ width: 760, height: 260, color: "#e4572e" }, opts || {});
  const padL = 64, padR = 24, padT = 18, padB = 30;
  const known = points.filter((p) => p.value !== null && p.value !== undefined);
  const ys = known.map((p) => p.value);
  const min = Math.min(...ys), max = Math.max(...ys);
  const span = max - min || 1;
  const lo = min - span * 0.12, hi = max + span * 0.12;
  const x = (i) => padL + ((o.width - padL - padR) * i) / (points.length - 1);
  const y = (v) => padT + ((hi - v) / (hi - lo)) * (o.height - padT - padB);
  const svg = el("svg", { viewBox: `0 0 ${o.width} ${o.height}`, role: "img",
    "aria-label": o.label || "Trend chart" });
  // Gridlines at the min, middle and max of the plotted range.
  [lo, (lo + hi) / 2, hi].forEach((gv) => {
    svg.appendChild(el("line", { x1: padL, x2: o.width - padR, y1: y(gv), y2: y(gv),
      stroke: "#e5ddc8", "stroke-width": 1 }));
    svg.appendChild(el("text", { x: padL - 8, y: y(gv) + 4, class: "axis", "text-anchor": "end" },
      "$" + Math.round(gv).toLocaleString("en-US")));
  });
  let d = "";
  let started = false;
  points.forEach((p, i) => {
    if (p.value === null || p.value === undefined) { started = false; return; }
    d += (started ? " L" : "M") + x(i).toFixed(1) + " " + y(p.value).toFixed(1);
    started = true;
  });
  svg.appendChild(el("path", { d, fill: "none", stroke: o.color, "stroke-width": 2.5,
    "stroke-linejoin": "round", "stroke-linecap": "round" }));
  points.forEach((p, i) => {
    svg.appendChild(el("text", { x: x(i), y: o.height - 8, class: "axis", "text-anchor": "middle" },
      String(p.year)));
    if (p.value !== null && p.value !== undefined) {
      svg.appendChild(el("circle", { cx: x(i), cy: y(p.value), r: 4.5, fill: o.color,
        stroke: "#fff", "stroke-width": 1.5 }));
      svg.appendChild(el("text", { x: x(i), y: y(p.value) - 10, class: "bar-value", "text-anchor": "middle" },
        "$" + Math.round(p.value).toLocaleString("en-US")));
    }
  });
  return svg;
}
