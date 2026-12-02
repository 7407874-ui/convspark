/** Exact conversion helpers shared by the pages and the test suite. */

export function tidy(n) {
  if (!Number.isFinite(n)) return n;
  if (Object.is(n, -0)) return 0;
  const next = Number(n.toPrecision(12));
  return Object.is(next, -0) ? 0 : next;
}

export function toBase(value, unit) {
  if (!Number.isFinite(value)) return NaN;
  if (unit.type === "factor") return value * unit.factor;
  if (unit.type === "affine") return value * unit.scale + unit.offset;
  if (unit.type === "reciprocal") {
    if (value === 0) return NaN;
    return unit.k / value;
  }
  return NaN;
}

export function fromBase(base, unit) {
  if (!Number.isFinite(base)) return NaN;
  if (unit.type === "factor") return base / unit.factor;
  if (unit.type === "affine") return (base - unit.offset) / unit.scale;
  if (unit.type === "reciprocal") {
    if (base === 0) return NaN;
    return unit.k / base;
  }
  return NaN;
}

export function convert(value, from, to) {
  return fromBase(toBase(value, from), to);
}

export function describeConversion(from, to, locale) {
  const y1 = convert(1, from, to);
  const y2 = convert(2, from, to);
  const fromSymbol = from.symbol;
  const toSymbol = to.symbol;
  if (Number.isFinite(y1) && Number.isFinite(y2) && Math.abs(y1 - 2 * y2) <= 1e-6 * Math.max(1, Math.abs(y1))) {
    return `${toSymbol} = ${formatNumber(y1, locale, "sig", 10)} ÷ ${fromSymbol}`;
  }
  if (!Number.isFinite(y1) || !Number.isFinite(y2)) return "";
  const scale = y2 - y1;
  const intercept = y1 - scale;
  const scaleText = formatNumber(scale, locale, "sig", 10);
  if (Math.abs(intercept) <= 1e-8 * Math.max(1, Math.abs(scale))) {
    return `${toSymbol} = ${fromSymbol} × ${scaleText}`;
  }
  const sign = intercept < 0 ? "−" : "+";
  return `${toSymbol} = ${fromSymbol} × ${scaleText} ${sign} ${formatNumber(Math.abs(intercept), locale, "sig", 10)}`;
}

export function formatNumber(n, locale, mode, digits) {
  if (!Number.isFinite(n)) return "—";
  const value = tidy(n);
  const places = mode === "dec"
    ? Math.max(0, Math.min(12, digits | 0))
    : Math.max(1, Math.min(12, digits | 0));
  const abs = Math.abs(value);
  const options = { useGrouping: true };
  if (mode === "dec") {
    options.minimumFractionDigits = places;
    options.maximumFractionDigits = places;
  } else {
    options.maximumSignificantDigits = places;
  }
  if (value !== 0 && (abs >= 1e9 || abs < 1e-6)) options.notation = "scientific";
  return new Intl.NumberFormat(locale, options).format(value);
}
