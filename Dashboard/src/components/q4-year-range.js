/** Native year sliders share a ruler and keep at least one year between their handles. */
export function yearRange(minYear, maxYear) {
  const root = document.createElement("fieldset");
  root.className = "q4-year-range";
  root.innerHTML = `
    <legend>Year range</legend>
    <div class="q4-year-endpoints" aria-hidden="true">
      <span>Start <strong></strong></span>
      <span>End <strong></strong></span>
    </div>
    <div class="q4-year-ruler">
      <div class="q4-year-scale" aria-hidden="true">
        <div class="q4-year-track"></div>
        <div class="q4-year-active-range"></div>
      </div>
      <input class="q4-year-start" type="range" aria-label="Start year">
      <input class="q4-year-end" type="range" aria-label="End year">
    </div>
    <button type="button">Reset years</button>
  `;

  const [startLabel, endLabel] = root.querySelectorAll("strong");
  const [startInput, endInput] = root.querySelectorAll("input");
  for (const input of [startInput, endInput]) {
    input.min = minYear;
    input.max = maxYear;
    input.step = 1;
  }

  const position = (year) => 100 * (maxYear - year) / (maxYear - minYear);
  const scale = root.querySelector(".q4-year-scale");
  const ticks = new Map();
  for (let year = maxYear; year >= minYear; year--) {
    const tick = document.createElement("span");
    tick.className = "q4-year-tick";
    tick.textContent = year;
    tick.style.top = `${position(year)}%`;
    scale.append(tick);
    ticks.set(year, tick);
  }

  function setRange(start, end) {
    startInput.valueAsNumber = start;
    endInput.valueAsNumber = end;
    const previous = root.value;
    if (previous?.[0] === start && previous[1] === end) return;

    root.value = [start, end];
    startLabel.textContent = start;
    endLabel.textContent = end;
    root.style.setProperty("--q4-range-top", `${position(end)}%`);
    root.style.setProperty("--q4-range-bottom", `${100 - position(start)}%`);
    for (const [year, tick] of ticks) {
      tick.classList.toggle("q4-year-selected", year >= start && year <= end);
      tick.classList.toggle("q4-year-boundary", year === start || year === end);
    }

    if (previous) root.dispatchEvent(new Event("input", {bubbles: true}));
  }

  startInput.addEventListener("input", (event) => {
    event.stopPropagation();
    const end = root.value[1];
    setRange(Math.min(startInput.valueAsNumber, end - 1), end);
  });
  endInput.addEventListener("input", (event) => {
    event.stopPropagation();
    const start = root.value[0];
    setRange(start, Math.max(endInput.valueAsNumber, start + 1));
  });
  root.querySelector("button").addEventListener("click", () => setRange(minYear, maxYear));

  setRange(minYear, maxYear);
  return root;
}
