const comparisonLimit = 3;
const comparisonSelection = new Set();

function comparisonControl(restaurant) {
 return `<label class="compare-option"><input type="checkbox" data-compare-id="${restaurant.id}" aria-label="Compare ${esc(restaurant.n)}"> Compare</label>`;
}

function renderComparisonSelection() {
 const selected = Array.from(comparisonSelection, id => R[id].n);
 $("compare-status").textContent = selected.length
  ? `${selected.length} of ${comparisonLimit} restaurants selected: ${selected.join(", ")}`
  : `Select up to ${comparisonLimit} restaurants to compare.`;
 $("compare-clear").hidden = selected.length === 0;
 $("rg").querySelectorAll("[data-compare-id]").forEach(input => {
  input.checked = comparisonSelection.has(Number(input.dataset.compareId));
  input.disabled = !input.checked && comparisonSelection.size >= comparisonLimit;
 });
}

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
