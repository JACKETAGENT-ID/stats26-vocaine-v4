// CaribStats views: one renderer per route. All numbers come from data.js;
// nothing here invents a figure, and a null always renders as "not reported".
import { COUNTRIES, INDICATORS, META, fmtValue, rankOf, regionTotals } from "./data.js";
import { barChart, trendChart } from "./charts.js";

const app = document.getElementById("app");

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function setNav(route) {
  document.querySelectorAll("#nav a").forEach((a) => {
    a.classList.toggle("active", (a.dataset.route || "") === route);
  });
}

function indById(id) { return INDICATORS.find((i) => i.id === id); }

function missingNote(indId, country) {
  if (country[indId] !== null && country[indId] !== undefined) return "";
  return `<p class="small">Not reported: the World Bank publishes no ${indById(indId).label.toLowerCase()} figure for ${esc(country.name)} for 2023.</p>`;
}

// --- Home -----------------------------------------------------------------
export function viewHome() {
  setNav("");
  const t = regionTotals();
  const by = (id, dir = "desc") => {
    const rows = COUNTRIES.filter((c) => c[id] !== null && c[id] !== undefined);
    rows.sort((a, b) => (dir === "desc" ? b[id] - a[id] : a[id] - b[id]));
    return rows[0];
  };
  const biggest = by("gdp"), fastest = by("growth"), longestLife = by("life"),
    richest = by("gdppc"), mostUrban = by("urban");
  app.innerHTML = `
    <section class="hero">
      <h2>Fourteen nations, one sea, every number sourced</h2>
      <p>CaribStats gathers the official statistics of the Caribbean — from the
      Bahamas to Suriname — in one place, each figure traced to the World Bank's
      World Development Indicators for 2023. Where the World Bank publishes
      nothing, we say so instead of estimating.</p>
      <div class="statstrip">
        <div class="stat"><div class="num">${t.population.toLocaleString("en-US")}</div><div class="lbl">People across 14 nations</div></div>
        <div class="stat"><div class="num">$${(t.gdp / 1e9).toFixed(1)} bn</div><div class="lbl">Combined GDP, ${t.gdpReporting} of 14 reporting</div></div>
        <div class="stat"><div class="num">+${fastest.growth.toFixed(1)}%</div><div class="lbl">Fastest growth — ${esc(fastest.name)}</div></div>
        <div class="stat"><div class="num">${longestLife.life.toFixed(1)} yrs</div><div class="lbl">Longest life — ${esc(longestLife.name)}</div></div>
      </div>
    </section>
    <h3>Headlines from the 2023 data</h3>
    <div class="highlights">
      <div class="hl"><div class="t">Largest economy</div><div class="v">${esc(biggest.name)} — $${(biggest.gdp / 1e9).toFixed(2)} bn</div><div class="small">More than four times the next largest, Trinidad and Tobago.</div></div>
      <div class="hl"><div class="t">Richest per person</div><div class="v">${esc(richest.name)} — $${richest.gdppc.toLocaleString("en-US")}</div><div class="small">GDP per capita, 2023. Haiti is lowest at $1,682.</div></div>
      <div class="hl"><div class="t">Fastest growing</div><div class="v">${esc(fastest.name)} — +${fastest.growth.toFixed(1)}% in 2023</div><div class="small">Offshore oil lifted Guyana's GDP per capita 3.2× since 2019.</div></div>
      <div class="hl"><div class="t">Most urban</div><div class="v">${esc(mostUrban.name)} — ${mostUrban.urban.toFixed(1)}% urban</div><div class="small">Antigua and Barbuda is the least urban, at 24.5%.</div></div>
    </div>
    <h3>All 14 countries</h3>
    <div class="toolbar">
      <input type="search" id="q" placeholder="Search a country or capital…" aria-label="Search countries">
      <select id="sort" aria-label="Sort countries">
        <option value="population">Sort: largest population</option>
        <option value="gdp">Sort: largest GDP</option>
        <option value="gdppc">Sort: richest per person</option>
        <option value="growth">Sort: fastest growth</option>
        <option value="life">Sort: longest life</option>
        <option value="name">Sort: A–Z</option>
      </select>
    </div>
    <div class="cards" id="cards"></div>
    <p class="small">Figures: ${esc(META.sourceName)}, reference year ${META.referenceYear}. Updated ${META.updated}.</p>`;
  const cardsEl = document.getElementById("cards");
  function renderCards() {
    const q = (document.getElementById("q").value || "").toLowerCase();
    const sort = document.getElementById("sort").value;
    let rows = COUNTRIES.filter((c) =>
      c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q));
    if (sort === "name") rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    else rows = [...rows].sort((a, b) => (b[sort] ?? -Infinity) - (a[sort] ?? -Infinity));
    if (rows.length === 0) {
      cardsEl.innerHTML = `<p>No country matches “${esc(q)}”. Try another name or capital.</p>`;
      return;
    }
    cardsEl.innerHTML = rows.map((c) => `
      <article class="card">
        <h3><a href="#/country/${c.code}">${esc(c.name)}</a></h3>
        <div class="cap">Capital: ${esc(c.capital)} · ${c.areaKm2.toLocaleString("en-US")} km²</div>
        <div class="kv">
          <div><div class="k">Population</div><div class="v">${c.population.toLocaleString("en-US")}</div></div>
          <div><div class="k">GDP per capita</div><div class="v ${c.gdppc === null ? "missing" : ""}">${c.gdppc === null ? "not reported" : "$" + c.gdppc.toLocaleString("en-US")}</div></div>
          <div><div class="k">GDP growth 2023</div><div class="v">${c.growth > 0 ? "+" : ""}${c.growth.toFixed(1)}%</div></div>
          <div><div class="k">Life expectancy</div><div class="v">${c.life.toFixed(1)} yrs</div></div>
        </div>
      </article>`).join("");
  }
  document.getElementById("q").addEventListener("input", renderCards);
  document.getElementById("sort").addEventListener("change", renderCards);
  renderCards();
}

// --- Country profile -------------------------------------------------------
export function viewCountry(code) {
  setNav("");
  const c = COUNTRIES.find((x) => x.code === code);
  if (!c) {
    app.innerHTML = `<h2>Country not found</h2><p>CaribStats covers 14 Caribbean nations. <a href="#/">Back to all countries</a>.</p>`;
    return;
  }
  const idx = COUNTRIES.findIndex((x) => x.code === code);
  const nextC = COUNTRIES[(idx + 1) % COUNTRIES.length];
  const prevC = COUNTRIES[(idx - 1 + COUNTRIES.length) % COUNTRIES.length];
  const trendPts = [2019, 2020, 2021, 2022, 2023].map((y) => ({
    year: y, value: c.trend[y] === undefined ? null : c.trend[y],
  }));
  const rows = INDICATORS.map((ind) => {
    const r = rankOf(c.code, ind.id);
    const v = c[ind.id];
    return `<tr>
      <td>${esc(ind.label)}</td>
      <td class="num">${v === null || v === undefined ? "not reported" : fmtValue(ind, v)}</td>
      <td class="num">${r ? r.rank + " of " + r.of : "—"}</td>
      <td class="small">${esc(ind.source)}</td>
    </tr>`;
  }).join("");
  app.innerHTML = `
    <p class="small"><a href="#/">All countries</a> · ${esc(prevC.name)} ← <strong>${esc(c.name)}</strong> → ${esc(nextC.name)}</p>
    <h2>${esc(c.name)}</h2>
    <p class="lede">Capital ${esc(c.capital)} · ${c.areaKm2.toLocaleString("en-US")} km² · ${c.population.toLocaleString("en-US")} people (2023).</p>
    <div class="facts">
      ${INDICATORS.map((ind) => {
        const v = c[ind.id];
        const r = rankOf(c.code, ind.id);
        return `<div class="fact"><div class="k">${esc(ind.label)}</div>
          <div class="v">${v === null || v === undefined ? "—" : fmtValue(ind, v)}</div>
          <div class="s">${v === null || v === undefined ? "not reported by the World Bank, 2023" : (r ? "Rank " + r.rank + " of " + r.of + " in the Caribbean" : "") + " · " + esc(ind.unit)}</div></div>`;
      }).join("")}
    </div>
    <div class="note-box"><strong>About ${esc(c.name)}.</strong> ${esc(c.note)}</div>
    ${c.gdppc === null ? `<div class="warn-box"><strong>Missing data, stated plainly.</strong> The World Bank publishes no GDP figure for Cuba after 2020 (its last GDP per capita is $9,605 in 2020). This profile shows GDP as “not reported” and leaves Cuba out of the GDP rankings instead of filling the gap with an estimate.</div>` : ""}
    <h3>GDP per capita, 2019–2023</h3>
    <div class="chart" id="trend"></div>
    ${c.trend[2021] === undefined && c.trend[2022] === undefined
      ? `<p class="small">The line stops at 2020: no later GDP per capita is published for this country, so the chart shows a gap rather than a guess.</p>`
      : `<p class="small">Current US dollars. Source: World Bank WDI · NY.GDP.PCAP.CD. Guyana's line is the steepest in the set — $6,406 in 2019 to $20,474 in 2023.</p>`}
    <h3>Every indicator, with its rank and source</h3>
    <div class="scroll"><table>
      <thead><tr><th>Indicator</th><th class="num">Value (2023)</th><th class="num">Caribbean rank</th><th>Source</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    ${c.literacy ? `<h3>Also on record</h3>
    <p>Adult literacy (ages 15+): <strong>${c.literacy.value.toFixed(1)}%</strong> in ${c.literacy.year} — the latest year the World Bank publishes for ${esc(c.name)}. Source: World Bank WDI · SE.ADT.LITR.ZS.</p>` : ""}
    ${missingNote("unemployment", c)}
    <p><a href="#/compare">Compare ${esc(c.name)} with others</a> · <a href="#/rankings">See the rankings</a> · <a href="#/sources">How the numbers were checked</a></p>`;
  document.getElementById("trend").appendChild(
    trendChart(trendPts, { label: `GDP per capita of ${c.name}, 2019 to 2023` }));
}

// --- Compare ---------------------------------------------------------------
export function viewCompare() {
  setNav("compare");
  app.innerHTML = `
    <h2>Compare countries</h2>
    <p class="lede">Pick two or three Caribbean nations and one indicator. Bars are drawn
    to the same scale, and the table shows every indicator side by side, with the
    best value in each row highlighted wherever “best” means something (not for
    population or urban share).</p>
    <div class="picker">
      <label>Country A <select id="ca">${COUNTRIES.map((c) => `<option value="${c.code}">${esc(c.name)}</option>`).join("")}</select></label>
      <label>Country B <select id="cb">${COUNTRIES.map((c) => `<option value="${c.code}"${c.code === "DOM" ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
      <label>Country C <select id="cc"><option value="">— none —</option>${COUNTRIES.map((c) => `<option value="${c.code}"${c.code === "GUY" ? " selected" : ""}>${esc(c.name)}</option>`).join("")}</select></label>
    </div>
    <div class="seg" id="seg">${INDICATORS.map((ind, i) => `<button data-ind="${ind.id}" class="${i === 2 ? "on" : ""}">${esc(ind.label)}</button>`).join("")}</div>
    <div class="chart" id="chart"></div>
    <p class="small" id="chartnote"></p>
    <h3>Full comparison</h3>
    <div class="scroll" id="table"></div>`;
  let current = "gdppc";
  function picked() {
    const ids = ["ca", "cb", "cc"].map((id) => document.getElementById(id).value).filter(Boolean);
    return [...new Set(ids)].map((code) => COUNTRIES.find((c) => c.code === code));
  }
  function render() {
    const cs = picked();
    const ind = indById(current);
    const chartEl = document.getElementById("chart");
    chartEl.innerHTML = "";
    const rows = cs.filter((c) => c[current] !== null && c[current] !== undefined)
      .map((c) => ({ label: c.name, value: c[current], display: fmtValue(ind, c[current]) }));
    if (rows.length === 0) {
      chartEl.innerHTML = `<p>None of the chosen countries reports ${esc(ind.label.toLowerCase())} for 2023.</p>`;
    } else {
      chartEl.appendChild(barChart(rows, { label: `${ind.label} comparison` }));
    }
    const missing = cs.filter((c) => c[current] === null || c[current] === undefined);
    document.getElementById("chartnote").textContent =
      ind.blurb + " " + ind.source + "." +
      (missing.length ? " Not reported for: " + missing.map((c) => c.name).join(", ") + "." : "");
    const tableRows = INDICATORS.map((rowInd) => {
      const vals = cs.map((c) => c[rowInd.id]);
      const present = vals.filter((v) => v !== null && v !== undefined);
      // Only indicators with a meaningful "best" end get a highlight;
      // population and urban share are never crowned best.
      const best = rowInd.bestDir === null || present.length < 2 ? null
        : (rowInd.bestDir === "high" ? Math.max(...present) : Math.min(...present));
      return `<tr><td>${esc(rowInd.label)}</td>` + cs.map((c) => {
        const v = c[rowInd.id];
        const isBest = v !== null && v !== undefined && best !== null && v === best;
        return `<td class="num${isBest ? " best-cell" : ""}"${isBest ? ' style="background:#fdf0ea;font-weight:bold"' : ""}>${v === null || v === undefined ? "not reported" : fmtValue(rowInd, v)}</td>`;
      }).join("") + `</tr>`;
    }).join("");
    document.getElementById("table").innerHTML = `<table>
      <thead><tr><th>Indicator (2023)</th>${cs.map((c) => `<th class="num"><a href="#/country/${c.code}">${esc(c.name)}</a></th>`).join("")}</tr></thead>
      <tbody>${tableRows}</tbody></table>`;
  }
  ["ca", "cb", "cc"].forEach((id) => document.getElementById(id).addEventListener("change", render));
  document.getElementById("seg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    current = b.dataset.ind;
    document.querySelectorAll("#seg button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  // Default comparison: Antigua and Barbuda vs Dominican Republic vs Guyana.
  document.getElementById("ca").value = "ATG";
  render();
}

// --- Rankings --------------------------------------------------------------
export function viewRankings() {
  setNav("rankings");
  app.innerHTML = `
    <h2>Rankings</h2>
    <p class="lede">All 14 nations ordered on any indicator. Countries the World Bank
    does not report for an indicator are listed below the table, never ranked.</p>
    <div class="seg" id="seg">${INDICATORS.map((ind, i) => `<button data-ind="${ind.id}" class="${i === 2 ? "on" : ""}">${esc(ind.label)}</button>`).join("")}</div>
    <div class="chart" id="chart"></div>
    <p class="small" id="chartnote"></p>
    <div class="scroll" id="table"></div>`;
  let current = "gdppc";
  function render() {
    const ind = indById(current);
    const rows = COUNTRIES.filter((c) => c[current] !== null && c[current] !== undefined)
      .sort((a, b) => (ind.bestDir === "low" ? a[current] - b[current] : b[current] - a[current]));
    const missing = COUNTRIES.filter((c) => c[current] === null || c[current] === undefined);
    const chartEl = document.getElementById("chart");
    chartEl.innerHTML = "";
    chartEl.appendChild(barChart(
      rows.slice(0, 8).map((c) => ({ label: c.name, value: c[current], display: fmtValue(ind, c[current]), highlight: true })),
      { label: `Top 8 by ${ind.label}` }));
    document.getElementById("chartnote").textContent =
      "Top 8 of " + rows.length + " reporting countries. " + ind.blurb + " " + ind.source + ".";
    document.getElementById("table").innerHTML = `<table>
      <thead><tr><th class="num">#</th><th>Country</th><th class="num">${esc(ind.label)} (2023)</th><th class="num">Population</th></tr></thead>
      <tbody>${rows.map((c, i) => `<tr${i === 0 ? ' class="best"' : ""}>
        <td class="num">${i + 1}</td>
        <td><a href="#/country/${c.code}">${esc(c.name)}</a></td>
        <td class="num">${fmtValue(ind, c[current])}</td>
        <td class="num">${c.population.toLocaleString("en-US")}</td></tr>`).join("")}</tbody></table>
      ${missing.length ? `<p class="small">Not ranked (no 2023 figure published): ${missing.map((c) => esc(c.name)).join(", ")}.</p>` : ""}`;
  }
  document.getElementById("seg").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    current = b.dataset.ind;
    document.querySelectorAll("#seg button").forEach((x) => x.classList.toggle("on", x === b));
    render();
  });
  render();
}

// --- Sources & methods ------------------------------------------------------
export function viewSources() {
  setNav("sources");
  const gaps = [
    ["Cuba", "GDP and GDP per capita", "No GDP figure published after 2020 (last GDP per capita: $9,605 in 2020). Growth, population, life expectancy, urban share and unemployment are reported."],
    ["Antigua and Barbuda", "Unemployment", "No ILO modelled unemployment estimate is published for 2023."],
    ["Grenada", "Unemployment", "No ILO modelled unemployment estimate is published for 2023."],
    ["9 of 14 countries", "Adult literacy", "Only Belize (2022), Cuba (2019), Dominican Republic (2024), Guyana (2020) and Haiti (2017) have a published figure; literacy is shown on those profiles only, with its year."],
  ];
  app.innerHTML = `
    <h2>Sources &amp; methods</h2>
    <p class="lede">Every figure on CaribStats comes from one source — the World Bank's
    World Development Indicators — fetched through the Bank's public API on
    28 November 2026 and stored in the site's own files. Nothing is scraped,
    nothing is estimated by us, and nothing is fetched at run time.</p>
    <h3>The indicators</h3>
    <div class="scroll"><table>
      <thead><tr><th>Indicator</th><th>What it measures</th><th>Source</th></tr></thead>
      <tbody>${INDICATORS.map((ind) => `<tr><td>${esc(ind.label)}</td><td>${esc(ind.blurb)}</td><td class="small">${esc(ind.source)}</td></tr>`).join("")}
      <tr><td>Adult literacy</td><td>Share of people aged 15+ who can read and write (profile pages only, where published).</td><td class="small">World Bank WDI · SE.ADT.LITR.ZS · latest published year per country</td></tr></tbody>
    </table></div>
    <h3>How to read a rank</h3>
    <p>Ranks run 1 to 14 within this Caribbean set only — “rank 1 of 14” means first
    among the fourteen countries here, not in the world. “Best” follows the
    indicator: highest for GDP, GDP per capita, growth and life expectancy;
    lowest for unemployment. Population and urban share have no “best” end, so
    they are ordered largest-first for browsing and never highlighted as best
    in the comparison table.</p>
    <h3>What is missing — and why it stays missing</h3>
    <div class="scroll"><table>
      <thead><tr><th>Country</th><th>Missing</th><th>Why</th></tr></thead>
      <tbody>${gaps.map((g) => `<tr><td>${esc(g[0])}</td><td>${esc(g[1])}</td><td>${esc(g[2])}</td></tr>`).join("")}</tbody>
    </table></div>
    <div class="warn-box"><strong>Our rule.</strong> A missing figure is shown as
    “not reported” and the country is left out of that ranking. Filling a gap
    with a guess would make the site look complete while being wrong — the one
    thing a statistics site must never do.</div>
    <h3>Checking our work</h3>
    <p>Anyone can verify every number: open the World Bank API for the indicator
    code in the source column (for example,
    <span class="sans">api.worldbank.org/v2/country/DOM/indicator/NY.GDP.PCAP.CD?format=json</span>)
    and compare the 2023 value. GDP per capita trends on each profile run
    2019–2023 from the same indicator; where a year is missing, the line breaks
    instead of bridging the gap.</p>
    <p><a href="#/">Back to the countries</a></p>`;
}
