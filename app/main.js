// CaribStats router: hash routes, no framework. Unknown routes fall back
// to the home page so a mistyped link never shows a blank screen.
import { viewHome, viewCountry, viewCompare, viewRankings, viewSources } from "./views.js";

function route() {
  const hash = window.location.hash || "#/";
  const parts = hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  const [page, arg] = parts;
  if (page === "country" && arg) viewCountry(arg.toUpperCase());
  else if (page === "compare") viewCompare();
  else if (page === "rankings") viewRankings();
  else if (page === "sources") viewSources();
  else viewHome();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
