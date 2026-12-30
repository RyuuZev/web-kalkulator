const STORAGE_KEY = "numera.history.v1";
const MAX_HISTORY = 20;
const MAX_DIGITS = 15;
const ERROR_DIVIDE = "Cannot divide by 0";
const ERROR_OVERFLOW = "Result is undefined";

const els = {
  display: document.getElementById("display"),
  expression: document.getElementById("expression"),
  keys: document.getElementById("keys"),
  historyList: document.getElementById("historyList"),
  historyEmpty: document.getElementById("historyEmpty"),
  historyCount: document.getElementById("historyCount"),
  historySub: document.getElementById("historySub"),
  historyClear: document.getElementById("historyClear"),
  historyStatus: document.getElementById("historyStatus"),
  drawer: document.getElementById("historyDrawer"),
  overlay: document.getElementById("overlay"),
  drawerClose: document.getElementById("historyClose"),
  page: document.querySelector(".page"),
  openers: document.querySelectorAll("[data-history-open]"),
};

const state = {
  current: "0",
  previous: null,
  operator: null,
  reset: false,
  error: false,
  errorMessage: ERROR_DIVIDE,
  lastExpression: "",
  history: [],
};

function formatNumber(raw) {
  if (raw === null || raw === undefined || raw === "") return "0";
  const text = String(raw);
  if (text.includes("e") || text.includes("E")) return text;

  const negative = text.startsWith("-");
  const body = negative ? text.slice(1) : text;
  const [intPart, decPart] = body.split(".");
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  const decimals = decPart !== undefined ? "." + decPart : "";
  return (negative ? "-" : "") + grouped + decimals;
}

function operatorSymbol(op) {
  return { "+": "+", "-": "−", "*": "×", "/": "÷" }[op] || "";
}

function digitCount(value) {
  return (value.match(/\d/g) || []).length;
}

function evaluate(aStr, bStr, op) {
  const a = parseFloat(aStr);
  const b = parseFloat(bStr);
  let result;

  if (op === "+") result = a + b;
  else if (op === "-") result = a - b;
  else if (op === "*") result = a * b;
  else if (op === "/") {
    if (b === 0) return null;
    result = a / b;
  } else return null;

  if (!Number.isFinite(result)) return null;
  const rounded = parseFloat(result.toFixed(8));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function liveExpression() {
  if (state.error) return "";
  if (state.operator && state.previous !== null) {
    const tail = state.reset ? "" : " " + formatNumber(state.current);
    return formatNumber(state.previous) + " " + operatorSymbol(state.operator) + tail;
  }
  return "";
}

function render() {
  const text = state.error ? state.errorMessage : formatNumber(state.current);
  els.display.textContent = text;
  els.display.classList.toggle("is-error", state.error);
  els.display.classList.toggle("is-long", !state.error && text.length > 9 && text.length <= 13);
  els.display.classList.toggle("is-longer", !state.error && text.length > 13);

  const expression = state.lastExpression || liveExpression();
  els.expression.textContent = expression;
  els.expression.style.visibility = expression ? "visible" : "hidden";

  document.querySelectorAll("[data-op]").forEach((button) => {
    const active =
      !state.error && state.reset && state.operator !== null && button.dataset.op === state.operator;
    button.classList.toggle("is-active", active);
  });
}

function resetAll() {
  state.current = "0";
  state.previous = null;
  state.operator = null;
  state.reset = false;
  state.error = false;
  state.lastExpression = "";
}

function triggerError(message) {
  state.error = true;
  state.errorMessage = message || ERROR_DIVIDE;
  state.current = "0";
  state.previous = null;
  state.operator = null;
  state.reset = true;
  state.lastExpression = "";
  render();
}

function inputDigit(digit) {
  if (state.error) resetAll();

  if (state.reset) {
    state.current = digit;
    state.reset = false;
  } else if (state.current === "0") {
    state.current = digit;
  } else if (digitCount(state.current) < MAX_DIGITS) {
    state.current += digit;
  }

  state.lastExpression = "";
  render();
}

function inputDecimal() {
  if (state.error) resetAll();

  if (state.reset) {
    state.current = "0.";
    state.reset = false;
  } else if (!state.current.includes(".") && !state.current.includes("e")) {
    state.current += ".";
  }

  state.lastExpression = "";
  render();
}

function setOperator(op) {
  if (state.error) return;

  if (state.operator && state.previous !== null && !state.reset) {
    const result = evaluate(state.previous, state.current, state.operator);
    if (result === null) {
      triggerError();
      return;
    }
    state.current = result;
  }

  state.previous = state.current;
  state.operator = op;
  state.reset = true;
  state.lastExpression = "";
  render();
}

function equals() {
  if (state.error || state.operator === null || state.previous === null) return;

  const a = state.previous;
  const b = state.current;
  const expressionText = formatNumber(a) + " " + operatorSymbol(state.operator) + " " + formatNumber(b) + " =";
  const result = evaluate(a, b, state.operator);

  if (result === null) {
    state.lastExpression = expressionText;
    state.error = true;
    state.errorMessage =
      state.operator === "/" && parseFloat(b) === 0 ? ERROR_DIVIDE : ERROR_OVERFLOW;
    state.current = "0";
    state.previous = null;
    state.operator = null;
    state.reset = true;
    render();
    return;
  }

  state.lastExpression = expressionText;
  state.current = result;
  state.previous = null;
  state.operator = null;
  state.reset = true;
  state.error = false;

  addHistory(expressionText, result);
  render();
}

function clearEntry() {
  if (state.error) {
    resetAll();
    render();
    return;
  }

  state.current = "0";
  state.reset = false;
  state.lastExpression = "";
  render();
}

function backspace() {
  if (state.error) {
    resetAll();
    render();
    return;
  }

  if (state.reset) {
    state.current = "0";
    state.reset = false;
  } else {
    state.current = state.current.slice(0, -1);
    if (state.current === "" || state.current === "-") state.current = "0";
  }

  state.lastExpression = "";
  render();
}

function toggleSign() {
  if (state.error || state.current === "0" || state.current === "0.") return;

  if (state.current.startsWith("-")) {
    state.current = state.current.slice(1);
  } else {
    state.current = "-" + state.current;
  }

  state.reset = false;
  state.lastExpression = "";
  render();
}

function percent() {
  if (state.error) return;

  const base = parseFloat(state.current);
  let value = base / 100;

  if (state.operator && state.previous !== null && !state.reset) {
    value = (parseFloat(state.previous) * base) / 100;
  }

  const rounded = parseFloat(value.toFixed(8));
  state.current = Object.is(rounded, -0) ? "0" : String(rounded);
  state.reset = false;
  state.lastExpression = "";
  render();
}

function handleAction(action, data) {
  switch (action) {
    case "digit":
      inputDigit(data.value);
      break;
    case "decimal":
      inputDecimal();
      break;
    case "operator":
      setOperator(data.op);
      break;
    case "equals":
      equals();
      break;
    case "clear-entry":
      clearEntry();
      break;
    case "clear-all":
      resetAll();
      render();
      break;
    case "backspace":
      backspace();
      break;
    case "sign":
      toggleSign();
      break;
    case "percent":
      percent();
      break;
    default:
      break;
  }
}

function loadHistory() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.expression === "string" && typeof item.result === "string")
      .slice(0, MAX_HISTORY);
  } catch (error) {
    return [];
  }
}

function saveHistory() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.history));
  } catch (error) {
    /* storage unavailable */
  }
}

function addHistory(expression, result) {
  state.history.unshift({ expression, result });
  state.history = state.history.slice(0, MAX_HISTORY);
  saveHistory();
  renderHistory();
}

function renderHistory() {
  els.historyList.innerHTML = "";

  state.history.forEach((item) => {
    const li = document.createElement("li");
    li.className = "history__item";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "history__btn";
    button.dataset.result = item.result;
    button.setAttribute(
      "aria-label",
      "Use result " + formatNumber(item.result) + " from " + item.expression
    );

    const expr = document.createElement("span");
    expr.className = "history__expr";
    expr.textContent = item.expression;

    const value = document.createElement("span");
    value.className = "history__result";
    value.textContent = formatNumber(item.result);

    button.append(expr, value);
    li.append(button);
    els.historyList.append(li);
  });

  const count = state.history.length;
  els.historyCount.textContent = String(count);
  els.historySub.textContent = count
    ? count + (count === 1 ? " saved calculation" : " saved calculations")
    : "Your recent calculations";
  els.openers.forEach((button) => {
    const label =
      count === 0 ? "Open history" : "Open history, " + count + (count === 1 ? " saved calculation" : " saved calculations");
    button.setAttribute("aria-label", label);
  });
  els.historyEmpty.classList.toggle("is-visible", count === 0);
  els.historyClear.disabled = count === 0;
}

let lastFocused = null;
let drawerOpen = false;

function openDrawer() {
  if (drawerOpen) return;
  drawerOpen = true;
  lastFocused = document.activeElement;
  els.page.inert = true;
  els.drawer.classList.add("is-open");
  els.overlay.classList.add("is-open");
  els.drawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-locked");
  window.setTimeout(() => {
    els.drawerClose.focus({ preventScroll: true });
  }, 60);
}

function closeDrawer() {
  if (!drawerOpen) return;
  drawerOpen = false;
  els.page.inert = false;
  if (lastFocused && typeof lastFocused.focus === "function") {
    lastFocused.focus({ preventScroll: true });
  }
  els.drawer.classList.remove("is-open");
  els.overlay.classList.remove("is-open");
  els.drawer.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-locked");
}

function clearHistory() {
  if (!state.history.length) return;
  state.history = [];
  saveHistory();
  renderHistory();
  els.historyStatus.textContent = "";
  window.setTimeout(() => {
    els.historyStatus.textContent = "History cleared.";
  }, 50);
  if (drawerOpen) els.drawerClose.focus({ preventScroll: true });
}

function flash(selector) {
  const button = document.querySelector(selector);
  if (!button) return;
  button.classList.add("is-pressed");
  window.setTimeout(() => button.classList.remove("is-pressed"), 120);
}

function handleKeydown(event) {
  const key = event.key;
  const target = event.target;
  const onButton = target instanceof Element && target.closest("button");

  if (drawerOpen) {
    if (key === "Escape") {
      event.preventDefault();
      closeDrawer();
    }
    if (key === "Tab") {
      const focusables = els.drawer.querySelectorAll("button:not([disabled])");
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    return;
  }

  if (onButton && (key === "Enter" || key === " ")) return;

  if (/^[0-9]$/.test(key)) {
    event.preventDefault();
    inputDigit(key);
    flash('[data-action="digit"][data-value="' + key + '"]');
  } else if (key === "." || key === ",") {
    event.preventDefault();
    inputDecimal();
    flash('[data-action="decimal"]');
  } else if (key === "+" || key === "-" || key === "*" || key === "/") {
    event.preventDefault();
    setOperator(key);
    flash('[data-op="' + key + '"]');
  } else if (key === "Enter" || key === "=") {
    event.preventDefault();
    equals();
    flash('[data-action="equals"]');
  } else if (key === "Backspace") {
    event.preventDefault();
    backspace();
    flash('[data-action="backspace"]');
  } else if (key === "Delete") {
    event.preventDefault();
    clearEntry();
    flash('[data-action="clear-entry"]');
  } else if (key === "Escape" || key === "c" || key === "C") {
    event.preventDefault();
    resetAll();
    render();
    flash('[data-action="clear-all"]');
  } else if (key === "%") {
    event.preventDefault();
    percent();
    flash('[data-action="percent"]');
  }
}

els.keys.addEventListener("pointerdown", (event) => {
  if (event.target.closest("button")) event.preventDefault();
});

els.keys.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  handleAction(button.dataset.action, button.dataset);
});

els.historyList.addEventListener("click", (event) => {
  const button = event.target.closest(".history__btn");
  if (!button) return;

  state.current = button.dataset.result;
  state.previous = null;
  state.operator = null;
  state.reset = true;
  state.error = false;
  state.lastExpression = "";
  render();
  closeDrawer();
});

els.openers.forEach((button) => button.addEventListener("click", openDrawer));
els.drawerClose.addEventListener("click", closeDrawer);
els.overlay.addEventListener("click", closeDrawer);
els.historyClear.addEventListener("click", clearHistory);

document.addEventListener("keydown", handleKeydown);

state.history = loadHistory();
renderHistory();
render();
