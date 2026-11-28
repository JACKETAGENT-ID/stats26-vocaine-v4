// CaribStats data: 14 Caribbean nations, 2023 figures fetched from the
// World Bank World Development Indicators API on 2026-11-28 and rounded
// here for display. A null means the World Bank publishes no value for
// that country and year; the site shows it as "not reported" instead of
// guessing. Literacy is only published for five of the fourteen, so it is
// a profile-only extra with its own year, never a ranking input.
// Sources: World Bank WDI (SP.POP.TOTL, NY.GDP.MKTP.CD, NY.GDP.PCAP.CD,
// NY.GDP.MKTP.KD.ZG, SP.DYN.LE00.IN, SP.URB.TOTL.IN.ZS, SL.UEM.TOTL.ZS,
// SE.ADT.LITR.ZS); unemployment is the ILO modelled estimate carried by WDI.

export const META = {
  region: "Caribbean",
  countries: 14,
  referenceYear: 2023,
  updated: "2026-11-28",
  sourceName: "World Bank, World Development Indicators",
  sourceShort: "World Bank WDI",
};

export const INDICATORS = [
  // bestDir: which end of the scale "wins" a rank/highlight — "high",
  // "low", or null where neither end is better (population, urban share:
  // ranked largest-first for browsing, never highlighted as best).
  { id: "population", label: "Population", unit: "people", fmt: "int", higherBetter: false, bestDir: null,
    blurb: "Mid-year population estimate.", source: "World Bank WDI · SP.POP.TOTL · 2023" },
  { id: "gdp", label: "GDP", unit: "US$", fmt: "moneyBn", higherBetter: true, bestDir: "high",
    blurb: "Gross domestic product, current US dollars.", source: "World Bank WDI · NY.GDP.MKTP.CD · 2023" },
  { id: "gdppc", label: "GDP per capita", unit: "US$", fmt: "money", higherBetter: true, bestDir: "high",
    blurb: "GDP divided by mid-year population, current US dollars.", source: "World Bank WDI · NY.GDP.PCAP.CD · 2023" },
  { id: "growth", label: "GDP growth", unit: "% / year", fmt: "pct1", higherBetter: true, bestDir: "high",
    blurb: "Annual percentage growth of GDP at constant prices.", source: "World Bank WDI · NY.GDP.MKTP.KD.ZG · 2023" },
  { id: "life", label: "Life expectancy", unit: "years", fmt: "num1", higherBetter: true, bestDir: "high",
    blurb: "Life expectancy at birth, total population.", source: "World Bank WDI · SP.DYN.LE00.IN · 2023" },
  { id: "urban", label: "Urban share", unit: "% of population", fmt: "pct1", higherBetter: false, bestDir: null,
    blurb: "Share of the population living in urban areas.", source: "World Bank WDI · SP.URB.TOTL.IN.ZS · 2023" },
  { id: "unemployment", label: "Unemployment", unit: "% of labour force", fmt: "pct1", higherBetter: false, bestDir: "low",
    blurb: "Share of the labour force without work but available and seeking it (ILO modelled estimate).",
    source: "World Bank WDI · SL.UEM.TOTL.ZS · 2023 (ILO modelled)" },
];

export const COUNTRIES = [
  { code: "ATG", name: "Antigua and Barbuda", capital: "St. John's", areaKm2: 440,
    population: 93316, gdp: 2.05e9, gdppc: 22012, growth: 3.87, life: 77.6, urban: 24.5, unemployment: null,
    literacy: null, trend: { 2019: 18896, 2020: 15370, 2021: 17349, 2022: 20003, 2023: 22012 },
    note: "Smallest population in the set after St. Vincent; tourism-led economy, GDP per capita fully recovered past its 2019 level by 2023." },
  { code: "BHS", name: "Bahamas", capital: "Nassau", areaKm2: 13878,
    population: 399440, gdp: 15.27e9, gdppc: 38232, growth: 3.05, life: 74.6, urban: 81.3, unemployment: 8.64,
    literacy: null, trend: { 2019: 33640, 2020: 26179, 2021: 30368, 2022: 34957, 2023: 38232 },
    note: "Highest GDP per capita and highest urban share in the Caribbean set; an archipelago of about 700 islands and cays." },
  { code: "BRB", name: "Barbados", capital: "Bridgetown", areaKm2: 430,
    population: 282336, gdp: 7.22e9, gdppc: 25584, growth: 1.81, life: 76.2, urban: 59.4, unemployment: 6.54,
    literacy: null, trend: { 2019: 21929, 2020: 19181, 2021: 21084, 2022: 24393, 2023: 25584 },
    note: "Second-highest GDP per capita in the set; became a republic in 2021 while remaining in the Commonwealth." },
  { code: "BLZ", name: "Belize", capital: "Belmopan", areaKm2: 22966,
    population: 411106, gdp: 3.05e9, gdppc: 7425, growth: 0.50, life: 73.6, urban: 41.9, unemployment: 8.28,
    literacy: { value: 87.9, year: 2022 }, trend: { 2019: 6172, 2020: 5239, 2021: 6143, 2022: 7068, 2023: 7425 },
    note: "The only English-speaking country on the Central American mainland; home to the largest barrier reef in the northern hemisphere." },
  { code: "CUB", name: "Cuba", capital: "Havana", areaKm2: 109884,
    population: 11019931, gdp: null, gdppc: null, growth: -1.93, life: 78.1, urban: 77.1, unemployment: 1.73,
    literacy: { value: 97.7, year: 2019 }, trend: { 2019: 9232, 2020: 9605 },
    note: "Largest population in the set and longest life expectancy (78.1 years). The World Bank publishes no GDP figure for Cuba after 2020, so GDP and GDP per capita are shown as not reported rather than estimated." },
  { code: "DOM", name: "Dominican Republic", capital: "Santo Domingo", areaKm2: 48671,
    population: 11331265, gdp: 120.46e9, gdppc: 10630, growth: 2.19, life: 73.7, urban: 72.4, unemployment: 5.55,
    literacy: { value: 94.0, year: 2024 }, trend: { 2019: 8183, 2020: 7135, 2021: 8527, 2022: 10104, 2023: 10630 },
    note: "Largest economy in the set by far — about $120 billion in 2023, more than four times the next largest — and the second-largest population." },
  { code: "GRD", name: "Grenada", capital: "St. George's", areaKm2: 344,
    population: 117081, gdp: 1.34e9, gdppc: 11414, growth: 4.53, life: 75.2, urban: 36.5, unemployment: null,
    literacy: null, trend: { 2019: 10463, 2020: 8969, 2021: 9617, 2022: 10469, 2023: 11414 },
    note: "Known as the Island of Spice for its nutmeg and mace; third-fastest GDP growth in the set in 2023." },
  { code: "HTI", name: "Haiti", capital: "Port-au-Prince", areaKm2: 27750,
    population: 11637398, gdp: 19.57e9, gdppc: 1682, growth: -1.86, life: 64.9, urban: 54.4, unemployment: 14.46,
    literacy: { value: 68.0, year: 2017 }, trend: { 2019: 1352, 2020: 1290, 2021: 1825, 2022: 1748, 2023: 1682 },
    note: "Third-largest population in the set, but the lowest GDP per capita ($1,682), the shortest life expectancy (64.9 years) and the second-highest unemployment." },
  { code: "JAM", name: "Jamaica", capital: "Kingston", areaKm2: 10991,
    population: 2839786, gdp: 21.42e9, gdppc: 7542, growth: 2.75, life: 71.5, urban: 58.5, unemployment: 3.02,
    literacy: null, trend: { 2019: 6031, 2020: 5299, 2021: 5626, 2022: 6626, 2023: 7542 },
    note: "Lowest unemployment in the set among countries that report it (3.0% in 2023); GDP per capita up about a quarter since 2019." },
  { code: "LCA", name: "St. Lucia", capital: "Castries", areaKm2: 616,
    population: 179285, gdp: 2.44e9, gdppc: 13617, growth: 3.91, life: 72.7, urban: 29.1, unemployment: 12.09,
    literacy: null, trend: { 2019: 11764, 2020: 8537, 2021: 10481, 2022: 12976, 2023: 13617 },
    note: "GDP per capita rose about 16% from 2019 to 2023 despite the sharp 2020 drop; unemployment remains above 12%." },
  { code: "VCT", name: "St. Vincent and the Grenadines", capital: "Kingstown", areaKm2: 389,
    population: 101323, gdp: 1.07e9, gdppc: 10582, growth: 5.33, life: 71.2, urban: 47.7, unemployment: 18.35,
    literacy: null, trend: { 2019: 8741, 2020: 8351, 2021: 8641, 2022: 9694, 2023: 10582 },
    note: "Fastest-growing economy in the set in 2023 (+5.3%) and the highest unemployment (18.4%) — growth and jobs do not move together here." },
  { code: "TTO", name: "Trinidad and Tobago", capital: "Port of Spain", areaKm2: 5130,
    population: 1367510, gdp: 25.04e9, gdppc: 18308, growth: 1.47, life: 73.5, urban: 54.0, unemployment: 3.36,
    literacy: null, trend: { 2019: 17213, 2020: 15284, 2021: 17713, 2022: 20751, 2023: 18308 },
    note: "The set's energy economy — oil and gas drive the second-largest GDP ($25.0 billion) — and the only country whose GDP per capita fell in 2023." },
  { code: "GUY", name: "Guyana", capital: "Georgetown", areaKm2: 214969,
    population: 826353, gdp: 16.92e9, gdppc: 20474, growth: 33.80, life: 70.2, urban: 26.5, unemployment: 11.92,
    literacy: { value: 85.6, year: 2020 }, trend: { 2019: 6406, 2020: 6776, 2021: 9861, 2022: 17913, 2023: 20474 },
    note: "The outlier of the decade: offshore oil took GDP growth to +33.8% in 2023 and GDP per capita from $6,406 (2019) to $20,474 (2023) — more than triple in four years." },
  { code: "SUR", name: "Suriname", capital: "Paramaribo", areaKm2: 163820,
    population: 628886, gdp: 3.47e9, gdppc: 5522, growth: 2.42, life: 73.6, urban: 65.8, unemployment: 7.70,
    literacy: null, trend: { 2019: 6630, 2020: 4755, 2021: 5030, 2022: 6084, 2023: 5522 },
    note: "The only Dutch-speaking country in the set and the least densely settled mainland state; GDP per capita is still below its 2019 level." },
];

export function fmtValue(ind, v) {
  if (v === null || v === undefined) return "not reported";
  if (ind.fmt === "int") return Math.round(v).toLocaleString("en-US");
  if (ind.fmt === "money") return "$" + Math.round(v).toLocaleString("en-US");
  if (ind.fmt === "moneyBn") return "$" + (v / 1e9).toFixed(2) + " bn";
  if (ind.fmt === "pct1") return (v > 0 ? "+" : "") + v.toFixed(1) + "%";
  if (ind.fmt === "num1") return v.toFixed(1);
  return String(v);
}

// Rank of a country on one indicator (1 = best by the indicator's own
// direction; indicators with no "best" end — population, urban share — rank
// largest-first for browsing. Null values are never ranked.)
export function rankOf(code, indId) {
  const ind = INDICATORS.find((i) => i.id === indId);
  const desc = ind.bestDir !== "low";
  const rows = COUNTRIES.filter((c) => c[indId] !== null && c[indId] !== undefined)
    .sort((a, b) => (desc ? b[indId] - a[indId] : a[indId] - b[indId]));
  const pos = rows.findIndex((c) => c.code === code);
  return pos === -1 ? null : { rank: pos + 1, of: rows.length };
}

// Regional totals, computed from the data so the hero can never drift.
export function regionTotals() {
  const pop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const gdp = COUNTRIES.reduce((s, c) => s + (c.gdp || 0), 0);
  const reporting = COUNTRIES.filter((c) => c.gdp !== null).length;
  return { population: pop, gdp, gdpReporting: reporting };
}
