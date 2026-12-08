import assert from "assert";
import "../lib/string.js";

const str = "Ruby Dooby Doo!";
const hello = "hello";
const spaced = "      hello     world     ";
const n = "29";
const decimal = "29.5";

describe("first and last", function () {
  it("returns the first character of the string", function () {
    assert.equal(str.first, "R");
  });
  it("returns the last character of the string", function () {
    assert.equal(str.last, "!");
  });
});

describe("first_ and last_", function () {
  it("returns the first character of the string", function () {
    assert.equal(str.first_(), "R");
  });
  it("returns the first 4 characters of the string", function () {
    assert.equal(str.first_(4), "Ruby");
  });
  it("returns the last character of the string", function () {
    assert.equal(str.last_(), "!");
  });
  it("returns the last 4 character of the string", function () {
    assert.equal(str.last_(4), "Doo!");
  });
});

describe("starts_with and ends_with", function () {
  it("returns true if the string starts in the string provided as an argument", function () {
    assert.equal(str.starts_with("Ruby"), true);
  });
  it("returns false if the string does not start in the string provided as an argument", function () {
    assert.equal(str.starts_with("Doo!"), false);
  });
  it("returns true if the string ends in the string provided as an argument", function () {
    assert.equal(str.ends_with("Doo!"), true);
  });
  it("returns false if the string does not end in the string provided as an argument", function () {
    assert.equal(str.ends_with("Ruby"), false);
  });
});

describe("reverse function", function () {
  it("returns the string written backwards", function () {
    assert.equal(str.reverse, "!ooD ybooD ybuR");
  });
});

describe("to_i and to_f", function () {
  it("returns a numerical string as an iteger", function () {
    assert.equal(n.to_i, 29);
  });
  it("returns 0 if there is no number at the start of the string", function () {
    assert.equal(str.to_i, 0);
  });
  it("returns a decimal string as an decimal", function () {
    assert.equal(decimal.to_f, 29.5);
  });
  it("returns 0 if there is no number at the start of the string", function () {
    assert.equal(str.to_f, 0);
  });
});

describe("size", function () {
  it("returns how many characters in the string", function () {
    assert.equal(str.size, 15);
  });
});

describe("upcase and downcase", function () {
  it("returns the string all in uppercase", function () {
    assert.equal(str.upcase, "RUBY DOOBY DOO!");
  });
  it("returns the string all in lowercase", function () {
    assert.equal(str.downcase, "ruby dooby doo!");
  });
  it("returns the string with the first character upper case", function () {
    assert.equal(hello.upcase_first, "Hello");
  });
  it("returns the string with the first character lower case", function () {
    assert.equal(str.downcase_first, "ruby Dooby Doo!");
  });
});

describe("squish", function () {
  it("removes any excess spaces", function () {
    assert.equal(spaced.squish, "hello world");
  });
});

describe("strip", function () {
  it("removes leading and trailing whitespace", function () {
    assert.equal("  hello world \n".strip, "hello world");
  });
  it("removes tabs, newlines, vertical tabs, form feeds, carriage returns and nulls", function () {
    assert.equal("\0\t\n\v\f\r x \0\t\n\v\f\r ".strip, "x");
  });
  it("keeps whitespace inside the string", function () {
    assert.equal("  a   b  ".strip, "a   b");
  });
  it("does not remove non-breaking spaces, like Ruby", function () {
    assert.equal(" x ".strip, " x ");
  });
  it("returns an empty string for an empty or all-whitespace string", function () {
    assert.equal("".strip, "");
    assert.equal(" \t\n".strip, "");
  });
});

describe("lstrip", function () {
  it("removes only leading whitespace", function () {
    assert.equal("\0 \t x \n".lstrip, "x \n");
  });
});

describe("rstrip", function () {
  it("removes only trailing whitespace", function () {
    assert.equal(" \t x \0\n".rstrip, " \t x");
  });
});

describe("isBlank", function () {
  it("returns true if the string is empty", function () {
    assert.equal("".isBlank, true);
  });
  it("returns true if the string is just empty space", function () {
    assert.equal("         ".isBlank, true);
  });
  it("returns false if the string is not empty", function () {
    assert.equal(str.isBlank, false);
  });
});

describe("isEmpty", function () {
  it("returns true if the string is empty", function () {
    assert.equal("".isEmpty, true);
  });
  it("returns false if the string is just empty space", function () {
    assert.equal("         ".isEmpty, false);
  });
  it("returns false if the string is not empty", function () {
    assert.equal(str.isEmpty, false);
  });
});

describe("humanize, titleize and parameterize", function () {
  it("returns the string with each word capitalized", function () {
    assert.equal("ruby_dooby_doo".humanize, "Ruby dooby doo");
  });
  it("returns the string with id removed from the end and capitalized", function () {
    assert.equal("person_id".humanize, "Person");
  });
  it("returns the string with each word capitalized", function () {
    assert.equal("ruby_dooby_doo".titleize, "Ruby Dooby Doo");
  });
  it("returns the string joined by hyphens and all lower case", function () {
    assert.equal(str.parameterize, "ruby-dooby-doo");
  });
});

describe("count", function () {
  it("counts the number of characters that return true for the function provided", function () {
    assert.equal(str.count("o"), 4);
  });
});

describe("chars", function () {
  it("returns an array of each char in the string", function () {
    assert.deepEqual(str.chars, [
      "R",
      "u",
      "b",
      "y",
      " ",
      "D",
      "o",
      "o",
      "b",
      "y",
      " ",
      "D",
      "o",
      "o",
      "!",
    ]);
  });
});

describe("to_s", function () {
  it("returns the string itself", function () {
    assert.equal(str.to_s, str);
  });
});

describe("upcase_first edge cases", function () {
  it("keeps already capitalized string the same", function () {
    assert.equal("Hello".upcase_first, "Hello");
  });
  it("returns empty string unchanged", function () {
    assert.equal("".upcase_first, "");
  });
});

describe("downcase_first edge cases", function () {
  it("keeps already lowercase string the same", function () {
    assert.equal("ruby".downcase_first, "ruby");
  });
  it("returns empty string unchanged", function () {
    assert.equal("".downcase_first, "");
  });
});

describe("humanize extra cases", function () {
  it("capitalizes a plain word with no underscores", function () {
    assert.equal("person".humanize, "Person");
  });
});

describe("titlecase", function () {
  it("is the same as titleize", function () {
    assert.equal("ruby_dooby_doo".titlecase, "Ruby Dooby Doo");
  });
});

describe("parameterize edge cases", function () {
  it("returns empty string unchanged", function () {
    assert.equal("".parameterize, "");
  });
  it("removes punctuation and trims spaces", function () {
    assert.equal(" Ruby   Dooby  ".parameterize, "ruby-dooby");
  });
  it("returns empty string if only punctuation", function () {
    assert.equal("!@#".parameterize, "");
  });
});

describe("count edge cases", function () {
  it("returns 0 if the character is not found", function () {
    assert.equal(str.count("x"), 0);
  });
});

describe("first_ and last_ edge cases", function () {
  it("returns empty string when 0 is given", function () {
    assert.equal(str.first_(0), "");
    assert.equal(str.last_(0), "");
  });
  it("returns the whole string if n is larger than length", function () {
    assert.equal(str.first_(100), str);
    assert.equal(str.last_(100), str);
  });
  it("returns undefined for empty string with no argument", function () {
    assert.equal("".first_(), "");
    assert.equal("".last_(), "");
  });
});

describe("blank and empty aliases", function () {
  it("blank should work as alias for isBlank", function () {
    assert.equal("".blank, true);
    assert.equal("   ".blank, true);
    assert.equal(str.blank, false);
  });
  it("empty should work as alias for isEmpty", function () {
    assert.equal("".empty, true);
    assert.equal("   ".empty, false);
    assert.equal(str.empty, false);
  });
});

describe("eql", function () {
  it("returns true if strings are strictly equal", function () {
    assert.equal("hello".eql("hello"), true);
    assert.equal("".eql(""), true);
  });
  it("returns false if strings are not equal", function () {
    assert.equal("Hello".eql("hello"), false);
    assert.equal("hello".eql("world"), false);
    assert.equal("hello".eql("hello "), false);
  });
});

describe("index", function () {
  it("returns the position of the first matching substring", function () {
    assert.strictEqual("..#..#".index("#"), 2);
    assert.strictEqual("hello".index("ll"), 2);
  });
  it("returns 0, not undefined, for a match at the start", function () {
    assert.strictEqual("#..".index("#"), 0);
  });
  it("returns undefined when there is no match", function () {
    assert.strictEqual("....".index("#"), undefined);
    assert.strictEqual("".index("a"), undefined);
  });
  it("accepts a regular expression", function () {
    assert.strictEqual("abc123".index(/\d/), 3);
    assert.strictEqual("abc".index(/\d/), undefined);
  });
  it("starts searching from an offset", function () {
    assert.strictEqual("..#..#".index("#", 3), 5);
    assert.strictEqual("..#..#".index(/#/, 3), 5);
    assert.strictEqual("..#..".index("#", 3), undefined);
  });
  it("counts a negative offset from the end", function () {
    assert.strictEqual("#..#.".index("#", -2), 3);
  });
  it("returns undefined for an offset outside the string", function () {
    assert.strictEqual("abc".index("a", 10), undefined);
    assert.strictEqual("abc".index("a", -10), undefined);
  });
  it("does not change the lastIndex of a global regexp passed in", function () {
    const re = /b/g;
    assert.strictEqual("abcb".index(re, 2), 3);
    assert.strictEqual(re.lastIndex, 0);
  });
});

describe("index with unusual arguments", function () {
  it("ignores the sticky flag and keeps scanning forward", function () {
    assert.strictEqual("abcb".index(/b/y, 2), 3);
  });
  it("throws a TypeError for a pattern that is not a string or RegExp", function () {
    assert.throws(() => "a1".index(1), TypeError);
  });
});

describe("rindex", function () {
  it("returns the position of the last matching substring", function () {
    assert.strictEqual("..#..#".rindex("#"), 5);
    assert.strictEqual("abcabc".rindex("abc"), 3);
  });
  it("returns undefined when there is no match", function () {
    assert.strictEqual("hello".rindex("z"), undefined);
    assert.strictEqual("".rindex("a"), undefined);
  });
  it("searches backwards from an offset", function () {
    assert.strictEqual("..#..#".rindex("#", 4), 2);
    assert.strictEqual("abcabc".rindex("abc", 2), 0);
  });
  it("counts a negative offset from the end", function () {
    assert.strictEqual("hello".rindex("l", -3), 2);
    assert.strictEqual("hello".rindex("h", -10), undefined);
  });
  it("treats an offset past the end as the end", function () {
    assert.strictEqual("hello".rindex("o", 100), 4);
  });
  it("returns the length for an empty substring", function () {
    assert.strictEqual("hello".rindex(""), 5);
  });
  it("accepts a regular expression", function () {
    assert.strictEqual("abc123".rindex(/\d/), 5);
    assert.strictEqual("hello".rindex(/l+/), 3);
    assert.strictEqual("hello".rindex(/l+/, 2), 2);
    assert.strictEqual("abc".rindex(/\d/), undefined);
  });
  it("does not change the lastIndex of a global regexp passed in", function () {
    const re = /b/g;
    assert.strictEqual("abcb".rindex(re), 3);
    assert.strictEqual(re.lastIndex, 0);
  });
  it("throws a TypeError for a pattern that is not a string or RegExp", function () {
    assert.throws(() => "a1".rindex(1), TypeError);
  });
});

describe("emoji count as one character, like Ruby", function () {
  it("size", function () {
    assert.strictEqual("hi😀".size, 3);
  });
  it("reverse keeps emoji whole", function () {
    assert.strictEqual("hi😀".reverse, "😀ih");
  });
  it("chars", function () {
    assert.deepStrictEqual("hi😀".chars, ["h", "i", "😀"]);
  });
  it("first and last", function () {
    assert.strictEqual("😀hi".first, "😀");
    assert.strictEqual("hi😀".last, "😀");
  });
  it("first_ and last_", function () {
    assert.strictEqual("😀😀😀".first_(2), "😀😀");
    assert.strictEqual("hi😀".last_(1), "😀");
  });
  it("upcase_first leaves a leading emoji alone", function () {
    assert.strictEqual("😀hi".upcase_first, "😀hi");
  });
  it("index and rindex give character positions", function () {
    assert.strictEqual("😀a😀b".index("b"), 3);
    assert.strictEqual("😀😀#".index("#", -1), 2);
    assert.strictEqual("a😀b".index(/b/), 2);
    assert.strictEqual("😀a😀a".rindex("a"), 3);
    assert.strictEqual("😀a😀a".rindex("a", 2), 1);
    assert.strictEqual("a😀b😀c".rindex(/😀/), 3);
  });
  it("emoji built from several code points count as several, as in Ruby", function () {
    assert.strictEqual("👍🏽".size, 2);
  });
});

describe("from and to", function () {
  it("from returns the string from a position to the end", function () {
    assert.strictEqual("hello".from(0), "hello");
    assert.strictEqual("hello".from(2), "llo");
    assert.strictEqual("hello".from(5), "");
  });
  it("from counts a negative position from the end", function () {
    assert.strictEqual("hello".from(-2), "lo");
  });
  it("from returns undefined for a position outside the string", function () {
    assert.strictEqual("hello".from(6), undefined);
    assert.strictEqual("hello".from(-6), undefined);
  });
  it("to returns the string up to and including a position", function () {
    assert.strictEqual("hello".to(0), "h");
    assert.strictEqual("hello".to(2), "hel");
    assert.strictEqual("hello".to(10), "hello");
  });
  it("to counts a negative position from the end", function () {
    assert.strictEqual("hello".to(-2), "hell");
    assert.strictEqual("hello".to(-6), "");
  });
  it("count emoji as one character", function () {
    assert.strictEqual("hi😀x".from(2), "😀x");
    assert.strictEqual("hi😀x".to(2), "hi😀");
  });
  it("throw a TypeError when the position is not an integer", function () {
    assert.throws(() => "hello".from(undefined), TypeError);
    assert.throws(() => "hello".to("2"), TypeError);
  });
});

describe("delete", function () {
  it("removes every occurrence of the given characters", function () {
    assert.strictEqual("what? why?".delete("?"), "what why");
    assert.strictEqual("a?b!c".delete("?!"), "abc");
  });
  it("supports ranges", function () {
    assert.strictEqual("abcxyz".delete("a-c"), "xyz");
  });
  it("treats a leading ^ as everything except", function () {
    assert.strictEqual("a^b".delete("^a"), "a");
    assert.strictEqual("a^b".delete("^"), "ab");
  });
  it("treats - at either end as a literal -", function () {
    assert.strictEqual("a-b".delete("a-"), "b");
    assert.strictEqual("a-b".delete("-a"), "b");
  });
  it("lets a backslash escape the next character", function () {
    assert.strictEqual("a-^b".delete("\\-"), "a^b");
    assert.strictEqual("a-^b".delete("\\^a"), "-b");
  });
  it("only deletes characters in every selector when given several", function () {
    assert.strictEqual("hello world".delete("l", "lo"), "heo word");
    assert.strictEqual("hello".delete("a-z", "^l"), "ll");
  });
  it("treats an emoji as one character", function () {
    assert.strictEqual("a😀b".delete("😀"), "ab");
    assert.strictEqual("a😀b".delete("^😀"), "😀");
  });
  it("throws a RangeError for a backwards range", function () {
    assert.throws(() => "abc".delete("z-a"), RangeError);
  });
  it("throws a TypeError with no selectors or a selector that is not a string", function () {
    assert.throws(() => "abc".delete(), TypeError);
    assert.throws(() => "abc".delete(1), TypeError);
  });
  it("returns an empty string for an empty string, without checking selectors", function () {
    assert.strictEqual("".delete("z-a"), "");
  });
});

describe("squeeze and squeeze_", function () {
  it("squeeze collapses runs of the same character", function () {
    assert.strictEqual("mississippi".squeeze, "misisipi");
    assert.strictEqual("aaabbbaaa".squeeze, "aba");
    assert.strictEqual("".squeeze, "");
  });
  it("squeeze treats an emoji as one character", function () {
    assert.strictEqual("😀😀a".squeeze, "😀a");
  });
  it("squeeze_ only collapses runs of characters in the selectors", function () {
    assert.strictEqual("mississippi".squeeze_("sp"), "misisipi");
    assert.strictEqual("aabbcc".squeeze_("a-b"), "abcc");
    assert.strictEqual("aabbcc".squeeze_("a-z", "^b"), "abbc");
  });
  it("squeeze_ with no selectors collapses every run", function () {
    assert.strictEqual("aabbcc".squeeze_(), "abc");
  });
  it("squeeze_ throws for a backwards range, even on an empty string", function () {
    assert.throws(() => "".squeeze_("z-a"), RangeError);
  });
  it("squeeze_ throws a TypeError for a selector that is not a string", function () {
    assert.throws(() => "aa".squeeze_(1), TypeError);
  });
});

describe("chop", function () {
  it("removes the last character", function () {
    assert.strictEqual("105".chop, "10");
    assert.strictEqual("a".chop, "");
    assert.strictEqual("".chop, "");
  });
  it("removes \\r\\n together, like Ruby", function () {
    assert.strictEqual("line\r\n".chop, "line");
    assert.strictEqual("line\n".chop, "line");
  });
  it("removes an emoji whole", function () {
    assert.strictEqual("hi😀".chop, "hi");
  });
});

describe("tr", function () {
  it("replaces each character in from with the matching one in to", function () {
    assert.strictEqual("105".tr("0", "2"), "125");
    assert.strictEqual("hello".tr("el", "ip"), "hippo");
  });
  it("supports ranges", function () {
    assert.strictEqual("hello".tr("a-y", "b-z"), "ifmmp");
  });
  it("repeats the last character of to when to is shorter", function () {
    assert.strictEqual("hello".tr("a-y", "x"), "xxxxx");
  });
  it("replaces every character not listed when from starts with ^", function () {
    assert.strictEqual("hello".tr("^l", "*"), "**ll*");
  });
  it("deletes the characters when to is empty", function () {
    assert.strictEqual("hello".tr("l", ""), "heo");
  });
  it("treats an emoji as one character", function () {
    assert.strictEqual("a😀b".tr("😀", "x"), "axb");
    assert.strictEqual("ab".tr("a", "😀"), "😀b");
  });
  it("throws a RangeError for a backwards range", function () {
    assert.throws(() => "abc".tr("z-a", "x"), RangeError);
  });
  it("throws a TypeError when from or to is not a string", function () {
    assert.throws(() => "abc".tr(0, "2"), TypeError);
  });
});
