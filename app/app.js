// Bargain Beacon boot: reads the board's state from the page's address
// (search text, category, store, discount, verdict, sort) and from the hash
// (#/deal/<id> for a detail page), then renders. Every control updates the
// address, so a filtered view is a link you can share.

import { deals, CATEGORIES, STORES, CHECKED_LABEL } from "./data.js";
import { filterDeals, sortDeals, statsOf } from "./filters.js";
import { boardHtml, detailHtml } from "./render.js";

const root = document.getElementById("app");
const countEl = document.getElementById("count");
const statsEl = document.getElementById("stats");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const discountEl = document.getElementById("discount");
const verdictEl = document.getElementById("verdict");
const sortEl = document.getElementById("sort");

for (const category of CATEGORIES) {
  const option = document.createElement("option");
  option.value = category;
  option.textContent = category;
  categoryEl.appendChild(option);
}
for (const store of STORES) {
  const option = document.createElement("option");
  option.value = store;
  option.textContent = store;
  storeEl.appendChild(option);
}

function readState() {
  const params = new URLSearchParams(window.location.search);
  return {
    text: params.get("q") || "",
    category: params.get("cat") || "All",
    store: params.get("store") || "All",
    minDiscount: Number(params.get("off") || 0),
    verdict: params.get("verdict") || "All",
    sort: params.get("sort") || "best",
  };
}

function writeState(state) {
  const params = new URLSearchParams();
  if (state.text) params.set("q", state.text);
  if (state.category !== "All") params.set("cat", state.category);
  if (state.store !== "All") params.set("store", state.store);
  if (state.minDiscount) params.set("off", String(state.minDiscount));
  if (state.verdict !== "All") params.set("verdict", state.verdict);
  if (state.sort !== "best") params.set("sort", state.sort);
  const query = params.toString();
  const next = window.location.pathname + (query ? "?" + query : "") + window.location.hash;
  window.history.replaceState(null, "", next);
}

function render() {
  const state = readState();
  searchEl.value = state.text;
  categoryEl.value = state.category;
  storeEl.value = state.store;
  discountEl.value = String(state.minDiscount);
  verdictEl.value = state.verdict;
  sortEl.value = state.sort;

  const stats = statsOf(deals);
  statsEl.textContent =
    `${stats.count} checked deals · ${stats.stores} stores · ${stats.categories} categories · ` +
    `biggest cut ${stats.biggest}% · ${stats.newLows} new lows · all prices checked ${CHECKED_LABEL}`;

  const match = window.location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = deals.find((d) => d.id === match[1]);
    root.innerHTML = deal ? detailHtml(deal) : `<p class="empty">That deal is not on the board.</p>`;
    countEl.textContent = deal ? "Deal detail" : "Not found";
    window.scrollTo(0, 0);
    return;
  }

  const found = sortDeals(filterDeals(deals, state), state.sort);
  countEl.textContent = `${found.length} of ${deals.length} deals`;
  root.innerHTML = boardHtml(found);
}

function onControl() {
  writeState({
    text: searchEl.value,
    category: categoryEl.value,
    store: storeEl.value,
    minDiscount: Number(discountEl.value),
    verdict: verdictEl.value,
    sort: sortEl.value,
  });
  render();
}

searchEl.addEventListener("input", onControl);
categoryEl.addEventListener("change", onControl);
storeEl.addEventListener("change", onControl);
discountEl.addEventListener("change", onControl);
verdictEl.addEventListener("change", onControl);
sortEl.addEventListener("change", onControl);
window.addEventListener("hashchange", render);

render();
