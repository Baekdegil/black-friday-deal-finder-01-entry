// Filtering, sorting and verdict scoring for Bargain Beacon. Pure functions
// over the deal list: the page calls these and render.js draws the result.

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

// Verdict strength, highest first: used for the "Best first" sort.
export const VERDICT_RANK = {
  "New low": 4,
  "Strong deal": 3,
  "Fair deal": 2,
  "Weak deal": 1,
};

export function filterDeals(deals, query) {
  const text = (query.text || "").trim().toLowerCase();
  const category = query.category || "All";
  const store = query.store || "All";
  const minDiscount = query.minDiscount || 0;
  const verdict = query.verdict || "All";
  return deals.filter((deal) => {
    if (category !== "All" && deal.category !== category) return false;
    if (store !== "All" && deal.store !== store) return false;
    if (discountOf(deal) < minDiscount) return false;
    if (verdict !== "All" && deal.verdict !== verdict) return false;
    if (text) {
      const hay = `${deal.title} ${deal.store} ${deal.category} ${deal.source}`.toLowerCase();
      if (!text.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  });
}

export function sortDeals(deals, sort) {
  const list = deals.slice();
  if (sort === "discount") {
    list.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  } else if (sort === "saving") {
    list.sort((a, b) => savedOf(b) - savedOf(a));
  } else if (sort === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else {
    // "best": verdict strength first, then discount, then saving.
    list.sort(
      (a, b) =>
        VERDICT_RANK[b.verdict] - VERDICT_RANK[a.verdict] ||
        discountOf(b) - discountOf(a) ||
        savedOf(b) - savedOf(a),
    );
  }
  return list;
}

export function topDeals(deals, count) {
  return sortDeals(deals, "best").slice(0, count);
}

export function formatPrice(value) {
  return "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function statsOf(deals) {
  const discounts = deals.map(discountOf);
  return {
    count: deals.length,
    stores: new Set(deals.map((d) => d.store)).size,
    categories: new Set(deals.map((d) => d.category)).size,
    biggest: Math.max(...discounts),
    newLows: deals.filter((d) => d.verdict === "New low").length,
  };
}
