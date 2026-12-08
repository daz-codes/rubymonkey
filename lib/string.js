import { defineProperties } from "./define_properties.js";

// Ruby counts characters (Unicode code points), but JavaScript string
// positions count UTF-16 code units, where an emoji takes up two.
// codeUnitOffsets returns the code-unit position where each character
// starts (plus the end), or null when every character is one unit long.
const SURROGATE = /[\uD800-\uDFFF]/;
const codeUnitOffsets = (str) => {
  if (!SURROGATE.test(str)) return null;
  const offsets = [0];
  for (const ch of str) offsets.push(offsets[offsets.length - 1] + ch.length);
  return offsets;
};
const toUnit = (offsets, i) => (offsets ? offsets[i] : i);
const toChar = (offsets, unit) => {
  if (!offsets) return unit;
  let i = 0;
  while (offsets[i + 1] <= unit) i++;
  return i;
};
const charCount = (offsets, str) => (offsets ? offsets.length - 1 : str.length);

const checkPosition = (n) => {
  if (!Number.isInteger(n)) {
    throw new TypeError(`expected an integer position, got ${n}`);
  }
};

// Builds a test for one of Ruby's character selectors, as used by
// String#delete: "a-z" is a range, a leading "^" (when not the whole
// selector) means "every character except", and "\" escapes the next one.
const characterSelector = (selector) => {
  if (typeof selector !== "string") {
    throw new TypeError(`expected a string, got ${typeof selector}`);
  }
  const chars = Array.from(selector);
  const negate = chars.length > 1 && chars[0] === "^";
  const ranges = [];
  let i = negate ? 1 : 0;
  while (i < chars.length) {
    let c = chars[i];
    if (c === "\\" && i + 1 < chars.length) c = chars[++i];
    i++;
    if (chars[i] === "-" && i + 1 < chars.length) {
      const end = chars[i + 1];
      i += 2;
      const lo = c.codePointAt(0);
      const hi = end.codePointAt(0);
      if (lo > hi) {
        throw new RangeError(
          lo < 0x80 && hi < 0x80
            ? `invalid range "${c}-${end}" in string transliteration`
            : "invalid range in string transliteration",
        );
      }
      ranges.push([lo, hi]);
    } else {
      const cp = c.codePointAt(0);
      ranges.push([cp, cp]);
    }
  }
  return (ch) => {
    const cp = ch.codePointAt(0);
    return ranges.some(([lo, hi]) => cp >= lo && cp <= hi) !== negate;
  };
};

// Yields the code points a String#tr character list stands for, one at a
// time, like Ruby: "a-c" gives a, b, c and "\" escapes the next character.
// A backwards range only throws when it is reached, as in Ruby.
function* trCodePoints(chars, start = 0) {
  let i = start;
  while (i < chars.length) {
    let c = chars[i];
    if (c === "\\" && i + 1 < chars.length) c = chars[++i];
    i++;
    const lo = c.codePointAt(0);
    if (chars[i] === "-" && i + 1 < chars.length) {
      const end = chars[i + 1];
      i += 2;
      const hi = end.codePointAt(0);
      if (lo > hi) {
        throw new RangeError(
          lo < 0x80 && hi < 0x80
            ? `invalid range "${c}-${end}" in string transliteration`
            : "invalid range in string transliteration",
        );
      }
      for (let cp = lo; cp <= hi; cp++) yield cp;
    } else {
      yield lo;
    }
  }
}

const checkPattern = (pattern) => {
  if (typeof pattern !== "string" && !(pattern instanceof RegExp)) {
    throw new TypeError(`expected a string or RegExp, got ${typeof pattern}`);
  }
};

defineProperties(String.prototype, {
  // Accessors (getters)
  reverse: {
    get() {
      return Array.from(this).reverse().join("");
    },
  },
  size: {
    get() {
      return charCount(codeUnitOffsets(this), this);
    },
  },
  to_i: {
    get() {
      const n = parseInt(this);
      return isNaN(n) ? 0 : n;
    },
  },
  to_f: {
    get() {
      const n = parseFloat(this);
      return isNaN(n) ? 0 : n;
    },
  },
  to_s: {
    get() {
      return this;
    },
  },
  downcase: {
    get() {
      return this.toLowerCase();
    },
  },
  upcase: {
    get() {
      return this.toUpperCase();
    },
  },
  upcase_first: {
    get() {
      const first = this.first;
      return first === undefined ? "" : first.toUpperCase() + this.slice(first.length);
    },
  },
  downcase_first: {
    get() {
      const first = this.first;
      return first === undefined ? "" : first.toLowerCase() + this.slice(first.length);
    },
  },
  squeeze: {
    get() {
      return this.squeeze_();
    },
  },
  chop: {
    get() {
      if (this.endsWith("\r\n")) return this.slice(0, -2);
      return Array.from(this).slice(0, -1).join("");
    },
  },
  strip: {
    get() {
      return this.replace(/^[\0\t\n\v\f\r ]+|[\0\t\n\v\f\r ]+$/g, "");
    },
  },
  lstrip: {
    get() {
      return this.replace(/^[\0\t\n\v\f\r ]+/, "");
    },
  },
  rstrip: {
    get() {
      return this.replace(/[\0\t\n\v\f\r ]+$/, "");
    },
  },
  squish: {
    get() {
      return this.replace(/\s+/g, " ").trim();
    },
  },
  isBlank: {
    get() {
      return this.trim() === "";
    },
  },
  blank: {
    get() {
      return this.trim() === "";
    },
  },
  isEmpty: {
    get() {
      return this === "";
    },
  },
  empty: {
    get() {
      return this === "";
    },
  },
  humanize: {
    get() {
      const str = this.slice(-3) === "_id" ? this.slice(0, -3) : this;
      return str.replace(/_/g, " ").upcase_first;
    },
  },
  titleize: {
    get() {
      return this.humanize
        .split(" ")
        .map((word) => word.upcase_first)
        .join(" ");
    },
  },
  titlecase: {
    get() {
      return this.titleize;
    },
  },
  parameterize: {
    get() {
      return this.trim()
        .replace(/[.,\/#!$@%\^&\*;:{}=\-_`~()]/g, "")
        .toLowerCase()
        .replace(/\s+/g, "-");
    },
  },
  chars: {
    get() {
      return Array.from(this);
    },
  },
  first: {
    get() {
      return this.length ? String.fromCodePoint(this.codePointAt(0)) : undefined;
    },
  },
  last: {
    get() {
      return Array.from(this).at(-1);
    },
  },

  // Methods
  count: function (str) {
    return this.split(str).length - 1;
  },
  eql: function (str) {
    return this === str;
  },
  starts_with: function (str) {
    return this.slice(0, str.length) === str;
  },
  ends_with: function (str) {
    return this.slice(-str.length) === str;
  },
  first_: function (n = 1) {
    return n < 1 ? "" : Array.from(this).slice(0, n).join("");
  },
  last_: function (n = 1) {
    return n < 1 ? "" : Array.from(this).slice(-n).join("");
  },
  squeeze_: function (...selectors) {
    const tests = selectors.map(characterSelector);
    const chars = Array.from(this);
    return chars
      .filter(
        (ch, i) =>
          i === 0 || ch !== chars[i - 1] || !tests.every((test) => test(ch)),
      )
      .join("");
  },
  delete: function (...selectors) {
    // Ruby returns an empty string at once, without checking the selectors.
    if (this.length === 0) return "";
    if (selectors.length === 0) {
      throw new TypeError("wrong number of arguments (given 0, expected 1+)");
    }
    const tests = selectors.map(characterSelector);
    return Array.from(this)
      .filter((ch) => !tests.every((test) => test(ch)))
      .join("");
  },
  tr: function (from, to) {
    if (typeof from !== "string" || typeof to !== "string") {
      throw new TypeError("tr expects two strings");
    }
    if (this.length === 0) return "";
    if (to === "") return this.delete(from);
    const fromChars = Array.from(from);
    const toChars = Array.from(to);
    const chars = Array.from(this);
    if (fromChars.length > 1 && fromChars[0] === "^") {
      // Every character not listed becomes the last character of `to`.
      const listed = new Set(trCodePoints(fromChars, 1));
      let last;
      for (const cp of trCodePoints(toChars)) last = cp;
      const replacement = String.fromCodePoint(last);
      return chars.map((ch) => (listed.has(ch.codePointAt(0)) ? ch : replacement)).join("");
    }
    // Pair each character of `from` with the next one of `to`, repeating the
    // last character of `to` once it runs out. A later pairing wins.
    const table = new Map();
    const toCodes = trCodePoints(toChars);
    let replacement;
    let exhausted = false;
    for (const cp of trCodePoints(fromChars)) {
      if (!exhausted) {
        const next = toCodes.next();
        if (next.done) exhausted = true;
        else replacement = next.value;
      }
      table.set(cp, replacement);
    }
    return chars
      .map((ch) => {
        const cp = ch.codePointAt(0);
        return table.has(cp) ? String.fromCodePoint(table.get(cp)) : ch;
      })
      .join("");
  },
  from: function (n) {
    checkPosition(n);
    const chars = Array.from(this);
    const start = n < 0 ? chars.length + n : n;
    if (start < 0 || start > chars.length) return undefined;
    return chars.slice(start).join("");
  },
  to: function (n) {
    checkPosition(n);
    const chars = Array.from(this);
    const end = n < 0 ? chars.length + n : n;
    return end < 0 ? "" : chars.slice(0, end + 1).join("");
  },
  index: function (pattern, offset = 0) {
    checkPattern(pattern);
    const offsets = codeUnitOffsets(this);
    const length = charCount(offsets, this);
    const start = offset < 0 ? length + offset : offset;
    if (start < 0 || start > length) return undefined;
    let unit;
    if (pattern instanceof RegExp) {
      const re = new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, "") + "g");
      re.lastIndex = toUnit(offsets, start);
      const match = re.exec(this);
      unit = match ? match.index : -1;
    } else {
      unit = this.indexOf(pattern, toUnit(offsets, start));
    }
    return unit === -1 ? undefined : toChar(offsets, unit);
  },
  rindex: function (pattern, offset) {
    checkPattern(pattern);
    const offsets = codeUnitOffsets(this);
    const length = charCount(offsets, this);
    if (offset === undefined) offset = length;
    const start = Math.min(offset < 0 ? length + offset : offset, length);
    if (start < 0) return undefined;
    if (pattern instanceof RegExp) {
      const re = new RegExp(pattern.source, pattern.flags.replace(/[gy]/g, "") + "y");
      for (let i = start; i >= 0; i--) {
        re.lastIndex = toUnit(offsets, i);
        if (re.test(this)) return i;
      }
      return undefined;
    }
    const unit = this.lastIndexOf(pattern, toUnit(offsets, start));
    return unit === -1 ? undefined : toChar(offsets, unit);
  },
});
