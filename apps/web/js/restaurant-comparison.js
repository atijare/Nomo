const comparisonLimit = 3;
const comparisonSelection = new Set();

function comparisonButton(restaurant) {
 return `<button type="button" class="chip compare-button" data-compare-id="${restaurant.id}" aria-label="Compare ${esc(restaurant.n)}">Compare</button>`;
}

function renderComparisonSelection() {
 const selected = Array.from(comparisonSelection, id => R[id].n);
 $("compare-status").textContent = selected.length
  ? `${selected.length} of ${comparisonLimit} restaurants selected: ${selected.join(", ")}`
  : `Select up to ${comparisonLimit} restaurants to compare.`;
 $("rg").querySelectorAll("[data-compare-id]").forEach(button => {
  const pressed = comparisonSelection.has(Number(button.dataset.compareId));
  button.setAttribute("aria-pressed", String(pressed));
  button.classList.toggle("on", pressed);
  button.disabled = !pressed && comparisonSelection.size >= comparisonLimit;
 });
}

$("rg").addEventListener("click", event => {
 const button = event.target.closest("[data-compare-id]");
 if (!button) return;
 const id = Number(button.dataset.compareId);
 if (comparisonSelection.has(id)) {
  comparisonSelection.delete(id);
 } else if (comparisonSelection.size < comparisonLimit) {
  comparisonSelection.add(id);
 }
 renderComparisonSelection();
});
