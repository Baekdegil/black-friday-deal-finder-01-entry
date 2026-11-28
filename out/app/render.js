// Rendering for Bargain Beacon: turns a filtered deal list into cards, and
// one deal into its detail page. No network: every string comes from data.js.

import { discountOf, savedOf, formatPrice } from "./filters.js";

function verdictClass(verdict) {
  return "verdict-" + verdict.toLowerCase().replace(/ /g, "-");
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function cardHtml(deal) {
  const discount = discountOf(deal);
  const saved = savedOf(deal);
  return `
  <article class="card" data-id="${deal.id}">
    <div class="card-top">
      <span class="tag">${escapeHtml(deal.category)}</span>
      <span class="verdict ${verdictClass(deal.verdict)}">${escapeHtml(deal.verdict)}</span>
    </div>
    <h3><a href="#/deal/${deal.id}">${escapeHtml(deal.title)}</a></h3>
    <p class="store">${escapeHtml(deal.store)}</p>
    <p class="prices">
      <span class="sale">${formatPrice(deal.price)}</span>
      <span class="was">${formatPrice(deal.was)}</span>
      <span class="off">-${discount}%</span>
    </p>
    <p class="save">You save ${formatPrice(saved)}</p>
    <p class="evidence">${escapeHtml(deal.evidence)}</p>
    <p class="checked">Checked 28 Nov 2026 &middot; ${escapeHtml(deal.source)}</p>
    <p class="actions">
      <a class="buy" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
      <a class="details" href="#/deal/${deal.id}">Details</a>
    </p>
  </article>`;
}

export function boardHtml(list) {
  if (list.length === 0) {
    return `<p class="empty">No deals match. Try clearing a filter or searching for something else.</p>`;
  }
  return `<div class="grid">${list.map(cardHtml).join("")}</div>`;
}

export function detailHtml(deal) {
  const discount = discountOf(deal);
  const saved = savedOf(deal);
  const compare = (deal.also || [])
    .map(
      (row) =>
        `<tr><td>${escapeHtml(row.store)}</td><td>${formatPrice(row.price)}</td><td>${
          row.price > deal.price
            ? "+" + formatPrice(row.price - deal.price)
            : row.price === deal.price
              ? "same price"
              : "cheapest"
        }</td></tr>`,
    )
    .join("");
  return `
  <article class="detail">
    <p class="back"><a href="#/">&larr; Back to all deals</a></p>
    <div class="card-top">
      <span class="tag">${escapeHtml(deal.category)}</span>
      <span class="verdict ${verdictClass(deal.verdict)}">${escapeHtml(deal.verdict)}</span>
    </div>
    <h2>${escapeHtml(deal.title)}</h2>
    <p class="store">${escapeHtml(deal.store)}</p>
    <p class="prices big">
      <span class="sale">${formatPrice(deal.price)}</span>
      <span class="was">${formatPrice(deal.was)}</span>
      <span class="off">-${discount}%</span>
    </p>
    <p class="save">You save ${formatPrice(saved)} off the usual price.</p>
    <h3>Is it really a deal?</h3>
    <p>${escapeHtml(deal.evidence)}</p>
    <h3>Where the price was read</h3>
    <p>Checked 28 Nov 2026, 10:35 UTC. Source: ${escapeHtml(deal.source)}. Sale ends ${escapeHtml(deal.ends)}.</p>
    ${
      compare
        ? `<h3>Same product, other stores</h3>
    <table class="compare">
      <thead><tr><th>Store</th><th>Price</th><th>vs this deal</th></tr></thead>
      <tbody>
        <tr><td>${escapeHtml(deal.store)}</td><td>${formatPrice(deal.price)}</td><td>cheapest</td></tr>
        ${compare}
      </tbody>
    </table>`
        : ""
    }
    <p class="actions">
      <a class="buy" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} &rarr;</a>
    </p>
    <p class="fine">Prices move during Black Friday. Check the price at the store before you buy.</p>
  </article>`;
}
