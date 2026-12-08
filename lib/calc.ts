export type Op = "+" | "−" | "×" | "÷";

export const CALC_KEYS = ["C", "(", ")", "back", "7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", "0", ",", "%", "+", "="] as const;
export type CalcKey = (typeof CALC_KEYS)[number];

export type CalcState = {
  expr: string; // rumus yang sedang diketik (atau hasil, setelah "=")
  evaluated: boolean; // true setelah "=" ditekan
  history: string; // baris kecil di atas layar: rumus yang baru dihitung
  error: string | null; // pesan kesalahan
};

export const INITIAL_STATE: CalcState = { expr: "", evaluated: false, history: "", error: null };

const OPERATORS = ["+", "−", "×", "÷"];
const MAX_LENGTH = 64;
const MAX_DIGITS = 12;

class CalcError extends Error {}

const isDigit = (ch: string) => /\d/.test(ch);
const isOperator = (ch: string) => OPERATORS.includes(ch);
const count = (text: string, ch: string) => text.split(ch).length - 1;

// ---------- Pengurai rumus ----------

type Token = { type: "num"; value: number } | { type: "op"; value: "+" | "-" | "*" | "/" } | { type: "pct" } | { type: "lp" } | { type: "rp" };

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;

  while (i < expr.length) {
    const ch = expr[i];

    if (isDigit(ch)) {
      let j = i;
      while (j < expr.length && /[\d,]/.test(expr[j])) j++;
      const raw = expr.slice(i, j);
      if (count(raw, ",") > 1) throw new CalcError("Format tidak valid");
      tokens.push({ type: "num", value: Number(raw.replace(",", ".")) });
      i = j;
      continue;
    }

    switch (ch) {
      case "+":
        tokens.push({ type: "op", value: "+" });
        break;
      case "−":
      case "-":
        tokens.push({ type: "op", value: "-" });
        break;
      case "×":
        tokens.push({ type: "op", value: "*" });
        break;
      case "÷":
        tokens.push({ type: "op", value: "/" });
        break;
      case "%":
        tokens.push({ type: "pct" });
        break;
      case "(":
        tokens.push({ type: "lp" });
        break;
      case ")":
        tokens.push({ type: "rp" });
        break;
      default:
        throw new CalcError("Format tidak valid");
    }
    i++;
  }

  return tokens;
}

type Term = { value: number; percent: boolean };

// Tata bahasa: ekspresi → suku (+ −) ; suku → faktor (× ÷) ; faktor → (− +) faktor | angka% | (ekspresi)
function evaluate(expr: string): number {
  const tokens = tokenize(expr);
  let pos = 0;

  function parsePrimary(): number {
    const token = tokens[pos++];
    if (!token) throw new CalcError("Format tidak valid");
    if (token.type === "num") return token.value;

    if (token.type === "lp") {
      const value = parseExpression();
      if (tokens[pos]?.type !== "rp") throw new CalcError("Format tidak valid");
      pos++;
      return value;
    }

    throw new CalcError("Format tidak valid");
  }

  function parsePostfix(): Term {
    let value = parsePrimary();
    let percent = false;
    while (tokens[pos]?.type === "pct") {
      pos++;
      value /= 100;
      percent = true;
    }
    return { value, percent };
  }

  function parseUnary(): Term {
    const token = tokens[pos];
    if (token && token.type === "op" && (token.value === "-" || token.value === "+")) {
      pos++;
      const inner = parseUnary();
      return { value: token.value === "-" ? -inner.value : inner.value, percent: inner.percent };
    }
    return parsePostfix();
  }

  function parseTerm(): Term {
    let left = parseUnary();
    for (;;) {
      const token = tokens[pos];
      if (!token || token.type !== "op" || (token.value !== "*" && token.value !== "/")) return left;
      pos++;
      const right = parseUnary();
      if (token.value === "/" && right.value === 0) throw new CalcError("Tidak bisa dibagi 0");
      left = { value: token.value === "*" ? left.value * right.value : left.value / right.value, percent: false };
    }
  }

  function parseExpression(): number {
    let result = parseTerm().value;
    for (;;) {
      const token = tokens[pos];
      if (!token || token.type !== "op" || (token.value !== "+" && token.value !== "-")) return result;
      pos++;
      const right = parseTerm();
      // Seperti kalkulator HP: 50 + 10% = 55 (10% dari 50)
      const operand = right.percent ? result * right.value : right.value;
      result = token.value === "+" ? result + operand : result - operand;
    }
  }

  const value = parseExpression();
  if (pos < tokens.length) throw new CalcError("Format tidak valid");
  return value;
}

// ---------- Format ----------

// Dibulatkan ke 12 digit signifikan supaya 0,1 + 0,2 tidak jadi 0,30000000000000004
function formatResult(value: number): string {
  if (!Number.isFinite(value) || Math.abs(value) >= 1e15) throw new CalcError("Angka terlalu besar");

  const text = String(Number(value.toPrecision(MAX_DIGITS)));
  if (text.includes("e")) throw new CalcError("Angka di luar jangkauan");

  return text.replace(".", ",").replace("-", "−");
}

// Menambah pemisah ribuan pada setiap angka: 1234567,5 → 1.234.567,5
export function formatExpression(expr: string) {
  return expr.replace(/\d[\d,]*/g, (token) => token.replace(/^\d+/, (integer) => integer.replace(/\B(?=(\d{3})+(?!\d))/g, ".")));
}

// Membuang operator/kurung buka di ujung, lalu menutup kurung yang masih terbuka
function cleanForEval(expr: string) {
  const trimmed = expr.replace(/[+−×÷(]+$/, "");
  return trimmed + ")".repeat(Math.max(0, count(trimmed, "(") - count(trimmed, ")")));
}

// Hasil sementara yang tampil kecil di bawah rumus
export function previewOf(state: CalcState) {
  if (state.evaluated || state.error || !/[+−×÷()%]/.test(state.expr) || /^−?[\d,]+$/.test(state.expr)) return "";

  try {
    return formatExpression(formatResult(evaluate(cleanForEval(state.expr))));
  } catch {
    return "";
  }
}

// ---------- Aksi tombol ----------

function evaluateState(state: CalcState): CalcState {
  const cleaned = cleanForEval(state.expr);
  if (state.evaluated || cleaned === "") return state;

  try {
    const result = formatResult(evaluate(cleaned));
    return { expr: result, evaluated: true, history: `${formatExpression(cleaned)} =`, error: null };
  } catch (error) {
    return { ...INITIAL_STATE, error: error instanceof CalcError ? error.message : "Format tidak valid" };
  }
}

export function pressCalcKey(input: CalcState, key: CalcKey): CalcState {
  if (key === "C") return INITIAL_STATE;

  // Setelah error, ketikan berikutnya mulai dari kosong
  const state = input.error ? INITIAL_STATE : input;
  if (key === "=") return evaluateState(state);

  // Setelah "=": angka / koma / "(" memulai hitungan baru, tombol lain melanjutkan dari hasil
  const freshStart = state.evaluated && (key === "," || key === "(" || isDigit(key));
  const current: CalcState = freshStart ? INITIAL_STATE : state.evaluated ? { ...state, evaluated: false, history: "" } : state;

  const expr = current.expr;
  const last = expr.slice(-1);
  const edit = (next: string): CalcState => ({ ...current, expr: next });

  if (key === "back") return edit(expr.slice(0, -1));
  if (expr.length >= MAX_LENGTH) return state;

  // Angka
  if (isDigit(key)) {
    const tail = expr.match(/[\d,]+$/)?.[0] ?? "";
    if (tail.replace(",", "").length >= MAX_DIGITS) return state;
    if (last === ")" || last === "%") return edit(`${expr}×${key}`);
    if (tail === "0") return edit(expr.slice(0, -1) + key); // ganti "0" di depan
    return edit(expr + key);
  }

  // Koma
  if (key === ",") {
    const tail = expr.match(/[\d,]+$/)?.[0] ?? "";
    if (tail.includes(",")) return state;
    if (tail !== "") return edit(`${expr},`);
    if (last === ")" || last === "%") return edit(`${expr}×0,`);
    return edit(`${expr}0,`);
  }

  // Operator: mengganti operator sebelumnya; "−" boleh di awal atau setelah × ÷ (angka negatif)
  if (isOperator(key)) {
    const base = expr.replace(/[+−×÷]+$/, "");
    if (base === "" || base.endsWith("(")) return key === "−" ? edit(`${base}−`) : state;
    if (key === "−" && (last === "×" || last === "÷")) return edit(`${expr}−`);
    return edit(`${base}${key}`);
  }

  // Kurung buka: kali tersirat, mis. 2( → 2×(
  if (key === "(") {
    const implicitMultiply = isDigit(last) || last === "," || last === ")" || last === "%";
    return edit(`${expr}${implicitMultiply ? "×" : ""}(`);
  }

  // Kurung tutup: hanya jika ada kurung buka yang belum ditutup
  if (key === ")") {
    if (count(expr, "(") <= count(expr, ")") || !(isDigit(last) || last === ")" || last === "%")) return state;
    return edit(`${expr})`);
  }

  // Persen
  if (!(isDigit(last) || last === ")" || last === "%")) return state;
  return edit(`${expr}%`);
}
