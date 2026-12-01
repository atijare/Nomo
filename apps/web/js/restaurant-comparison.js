const comparisonLimit = 3;
const comparisonSelection = new Set();
const comparisonFields = [
 ["Cuisine", restaurant => restaurant.c],
 ["Price range", restaurant => restaurant.p],
 ["Rating", restaurant => restaurant.s],
 ["Location", restaurant => [restaurant.a, restaurant.city].filter(value => value?.trim()).join(", ")],
 ["Hours", restaurant => restaurant.hours]
];

function comparisonControl(restaurant) {
 return `<label class="compare-option"><input type="checkbox" data-compare-id="${restaurant.id}" aria-label="Compare ${esc(restaurant.n)}"> Compare</label>`;
}

function renderComparisonSelection() {
 const selected = Array.from(comparisonSelection, id => R[id]);
 $("compare-status").textContent = selected.length
  ? `${selected.length} of ${comparisonLimit} restaurants selected: ${selected.map(restaurant => restaurant.n).join(", ")}`
  : `Select up to ${comparisonLimit} restaurants to compare.`;
 $("compare-clear").hidden = selected.length === 0;
 renderComparisonTable(selected);
 $("rg").querySelectorAll("[data-compare-id]").forEach(input => {
  input.checked = comparisonSelection.has(Number(input.dataset.compareId));
  input.disabled = !input.checked && comparisonSelection.size >= comparisonLimit;
 });
}

function renderComparisonTable(restaurants) {
 $("compare-panel").hidden = restaurants.length === 0;
 if (!restaurants.length) {
  $("compare-table").replaceChildren();
  return;
 }

 const headings = restaurants.map(restaurant => `
  <th scope="col">${esc(restaurant.n)}
   <button class="chip" type="button" data-compare-remove="${restaurant.id}" aria-label="Remove ${esc(restaurant.n)} from comparison">Remove</button>
  </th>`).join("");
 const rows = comparisonFields.map(([label, read]) => {
  const cells = restaurants.map(restaurant => {
   const value = String(read(restaurant) ?? "").trim();
   return `<td>${esc(value || "Unavailable")}</td>`;
  }).join("");
  return `<tr><th scope="row">${label}</th>${cells}</tr>`;
 }).join("");
 $("compare-table").innerHTML = `<caption>Restaurant comparison</caption>
  <thead><tr><th scope="col">Detail</th>${headings}</tr></thead><tbody>${rows}</tbody>`;
}

$("compare-table").addEventListener("click", event => {
 const button = event.target.closest("[data-compare-remove]");
 if (!button) return;
 comparisonSelection.delete(Number(button.dataset.compareRemove));
 renderComparisonSelection();
 $("compare-status").focus();
});

$("compare-clear").addEventListener("click", () => {
 comparisonSelection.clear();
 renderComparisonSelection();
 $("compare-status").focus();
});

$("rg").addEventListener("change", event => {
 const input = event.target.closest("[data-compare-id]");
 if (!input) return;
 const id = Number(input.dataset.compareId);
 if (!input.checked) {
  comparisonSelection.delete(id);
 } else if (comparisonSelection.size < comparisonLimit) {
  comparisonSelection.add(id);
 }
 renderComparisonSelection();
});
