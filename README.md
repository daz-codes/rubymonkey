# Ruby Monkey

*Unashamedly monkey patching JavaScript to be more like Ruby.*

<img width="250" height="250" alt="ruby monkey" src="https://github.com/user-attachments/assets/cee09e69-6617-415b-ab66-7880032c3b63" />

Ruby (and Rails) has loads of really nice methods, now you can use them in JS as well!

Ruby Monkey helps to make your JavaScript code more code elegant, fun and productive!

Now you can write JS code like this:

```javascript
[1,2,3].last // 3
[1,2,3].count // 3
(21).ordinalize // "21st"
"RubyMonkey".downcase.reverse // "yeknomybur"
[1,2,3].sum.squared // 36
["A","A","C","A","B","A","B"].tally // {"A": 4, "C": 1, "B": 2}
(1).day.ago // yesterday
```

## Usage

```bash
npm install rubymonkey
```

Then just add either `require "rubymonkey"` or `import "rubymonkey"` to the top of any JS file and suddenly coding in JS becomes a lot more fun and productive!

In general, if you know the Ruby methods you should be able to use them in almost the same way, with a few slight changes:

* Blocks change to arrow functions
* JavaScript does not support appending symbols to the end of function names, so Boolean methods can't end in a `?`, so these have 2 versions, one without the `?` at the end and another with `is` prepended to the beginning.

So for example, this Ruby:

```ruby
[1,2,3].count{ |n| n.odd? }
```

Would be written in Ruby Monkey as either of the following:

```javascript
[1,2,3].count( n => n.isOdd )
```


```javascript
[1,2,3].count( n => n.odd )
```

## Template to Func

Ruby has this really nice syntax to make calling methods on objects easier, so instead of `[1,2,3].map { |n| n.next }` you can just write `[1,2,3].map(&:next)`

JavaScript doesn't let you use `&` and doesn't have symbol literals, but you can use `$` and it does have template literals and tag functions, so in Ruby Doo, you can do the same thing like this:

```javascript
[1,2,3].map($`next`)
```

# Number Methods

## `number.even` & `number.isEven`

Checks if the number is even.

```javascript
(4).even;  // true
(5).even;  // false
```

## `number.odd` & `number.isOdd`

Checks if the number is odd.

```javascript
(3).odd;   // true
(10).odd;  // false
```

## `number.to_s`

Converts the number to a string.

```javascript
(42).to_s;  // "42"
```

## `number.to_s_(base)`

Converts the number to a string in the given base, from 2 to 36, like Ruby's `to_s(base)`.

```javascript
(8).to_s_(8);      // "10"
(255).to_s_(2);    // "11111111"
(255).to_s_(16);   // "ff"
```

## `number.next`

Returns the next integer.

```javascript
(10).next;  // 11
```

## `number.round`

Rounds the number to the nearest integer.

```javascript
(4.7).round;  // 5
(4.2).round;  // 4
```

## `number.ceil`

Returns the smallest integer greater than or equal to the number.

```javascript
(4.2).ceil;  // 5
```

## `number.floor`

Returns the largest integer less than or equal to the number.

```javascript
(4.9).floor;  // 4
```

## `number.digits`

Returns an array of the digits of the number, last digit first, as Ruby's `digits` does. Throws a `RangeError` for a negative number.

```javascript
(123).digits;  // [3, 2, 1]
(0).digits;    // [0]
```

## `number.digits_(base)`

Like `digits`, but in the given base.

```javascript
(64).digits_(8);    // [0, 0, 1]
(255).digits_(16);  // [15, 15]
```

## `number.factors`

Returns an array of all factors of the number.

```javascript
(12).factors;  // [1, 2, 3, 4, 6, 12]
```

## `number.prime`

Checks if the number is prime. Throws a `TypeError` for a number that isn't an integer, as Ruby does.

```javascript
(7).prime;  // true
(9).prime;  // false
```

## `number.integer` and `number.isInteger`

Checks if the number is an integer.

```javascript
(10.5).integer;  // false
(10).integer;    // true
```

## `number.positive` & `number.isPositive`

Checks if the number is positive.

```javascript
(5).positive;   // true
(-3).positive;  // false
```

## `number.negative` & `number.isNegative`

Checks if the number is negative.

```javascript
(-10).negative;  // true
(5).negative;    // false
```

## `number.zero` & `number.isZero`

Checks if the number is zero.

```javascript
(0).zero;  // true
(1).zero;  // false
```

## `number.squared`

Returns the square of the number.

```javascript
(4).squared;  // 16
```

## `number.cubed`

Returns the cube of the number.

```javascript
(3).cubed;  // 27
```

## `number.ordinal`

Returns the ordinal suffix of the number.

```javascript
(1).ordinal;   // "st"
(2).ordinal;   // "nd"
(3).ordinal;   // "rd"
(4).ordinal;   // "th"
(11).ordinal;  // "th"
```

## `number.ordinalize`

Returns the number as an ordinal string.

```javascript
(1).ordinalize;   // "1st"
(2).ordinalize;   // "2nd"
(3).ordinalize;   // "3rd"
(4).ordinalize;   // "4th"
(11).ordinalize;  // "11th"
```

## `number.upto(n, func?)`

Iterates from the current number up to n, calling func if provided.

```javascript
(3).upto(6, console.log);
// Logs: 3, 4, 5, 6

(3).upto(6);
// Returns: [3, 4, 5, 6]
```

## `number.times(func)`

Executes func the given number of times, passing the index as an optional argument.

```javascript
(3).times(_ => console.log("Ruby!"));
// Logs: Ruby!Ruby!Ruby!

(3).times(i => console.log(`Iteration: ${i}`));
// Logs: Iteration: 0, Iteration: 1, Iteration: 2
```

## `number.mod(n)`

Returns the remainder of the number divided by n.

```javascript
(10).mod(3);  // 1
```

## `number.divmod(n)`

Returns an array containing the quotient and remainder of division by n.

```javascript
(10).divmod(3);  // [3, 1]
```

## `number.gcd(n)`

Computes the greatest common divisor (GCD) of the number and n.

```javascript
(48).gcd(18);  // 6
```

## `number.lcm(n)`

Computes the least common multiple (LCM) of the number and n.

```javascript
(4).lcm(6);  // 12
```

## `number.between(a, b)` & `number.isBetween(a,b)`

Checks if the number is between a and b (inclusive).

```javascript
(5).between(1, 10);  // true
(15).between(1, 10); // false
```

## `number.eql(n)`

Checks if the number is strictly equal to n.

```javascript
(5).eql(5); // true
(5).eql(3); // false
```

## `number.multiple_of(n)` & `number.divisble_by(n)`

Checks if the number is a multiple of `n`.

```javascript
(10).multiple_of(5);   // true
(10).multiple_of(3);   // false
```

```javascript
(10).divisible_by(5);  // true
(10).divisible_by(3);  // false
```

## `number.divisor_of(n)` & `number.factor_of(n)`

Checks if the number is a divisor (factor) of `n`.

```javascript
(5).divisor_of(10); // true
(3).divisor_of(10); // false
```

```javascript
(5).factor_of(10);  // true
(3).factor_of(10);  // false
```

## `number.pred`

Returns the predecessor (this - 1).

```javascript
(10).pred;  // 9
(1).pred;   // 0
```

## `number.downto(n, func?)`

Iterates from the current number down to n, calling func if provided.

```javascript
(6).downto(3, console.log);
// Logs: 6, 5, 4, 3

(6).downto(3);
// Returns: [6, 5, 4, 3]
```

## `number.div(n)`

Returns the integer division result (floor of division).

```javascript
(10).div(3);  // 3
(7).div(2);   // 3
```

## `number.modulo(n)`

Returns the modulo of the number divided by n. Alias for `mod`.

```javascript
(10).modulo(3);  // 1
(-10).modulo(3); // 2
```

## `number.hcf(n)`

Highest common factor. Alias for `gcd`.

```javascript
(48).hcf(18);  // 6
```

## `number.nonzero` & `number.isNonzero`

`isNonzero` returns true if the number is not zero. `nonzero` returns the number itself if non-zero, otherwise undefined.

```javascript
(5).isNonzero;  // true
(0).isNonzero;  // false
(5).nonzero;    // 5
(0).nonzero;    // undefined
```

## `number.abs`

Returns the absolute value of the number.

```javascript
(-5).abs;  // 5
(5).abs;   // 5
```

## `number.add(n)`

Returns the sum of the number and n.

```javascript
(5).add(3);  // 8
```

## `number.subtract(n)` & `number.minus(n)`

Returns the difference of the number and n.

```javascript
(10).subtract(3);  // 7
(10).minus(3);     // 7
```

## `number.multiply(n)`

Returns the product of the number and n.

```javascript
(5).multiply(3);  // 15
```

## `number.divide(n)`

Returns the quotient of the number divided by n.

```javascript
(10).divide(2);  // 5
(7).divide(2);   // 3.5
```

# String Methods

## Characters and emoji

Like Ruby, rubymonkey's string methods count characters, so an emoji counts as one character. JavaScript itself counts most emoji as two, so `"hi😀".length` is `4`, but `"hi😀".size` is `3`.

This applies to `size`, `reverse`, `chars`, `first`, `last`, `first_`, `last_`, `from`, `to`, `delete`, `squeeze`, `tr`, `chop`, `upcase_first`, `downcase_first`, `index` and `rindex`. None of them split an emoji in half.

```javascript
"hi😀".size;          // 3   ("hi😀".length is 4)
"hi😀".reverse;       // "😀ih"
"hi😀".last;          // "😀"
"😀a😀b".index("b");  // 3
```

Some emoji are built from more than one character, and they count as more than one, exactly as in Ruby. For example, a thumbs up with a skin tone (👍🏽) and a flag (🇬🇧) each count as two.

JavaScript's own string features still count emoji as two: `length`, `str[i]`, `slice` and `indexOf` all do. So a position from `index` can point to the wrong place if you pass it to `slice` on a string containing emoji. Stick to rubymonkey's methods when working with positions in such strings.

## `string.reverse`

Returns the string reversed.

```javascript
"hello".reverse;  // "olleh"
"hi😀".reverse;   // "😀ih"
```

## `string.size`
Returns the number of characters in the string. Unlike `length`, an emoji counts as one character.

```javascript
"hello".size;  // 5
"hi😀".size;   // 3
```

## `string.to_i`
Converts the string to an integer, returning 0 if conversion fails.

```javascript
"123".to_i;   // 123
"abc".to_i;   // 0
```

## `string.to_f`
Converts the string to a float, returning 0 if conversion fails.

```javascript
"12.34".to_f;   // 12.34
"abc".to_f;     // 0
```

## `string.downcase`
Returns the string in lowercase.

```javascript
"Hello".downcase;  // "hello"
```

## `string.upcase`
Returns the string in uppercase.

```javascript
"hello".upcase;  // "HELLO"
```

## `string.upcase_first`
Capitalizes only the first character of the string.

```javascript
"hello world".upcase_first;  // "Hello world"
```

## `string.downcase_first`

Lowercases only the first character of the string.

"Hello World".downcase_first;  // "hello World"

## `string.strip`, `string.lstrip`, `string.rstrip`

Remove whitespace from both ends (`strip`), the start (`lstrip`) or the end (`rstrip`) of the string. Like Ruby, whitespace means spaces, tabs, newlines, vertical tabs, form feeds, carriage returns and null characters. Unlike JavaScript's `trim`, other Unicode spaces such as the non-breaking space are kept.

```javascript
"  hello world \n".strip;  // "hello world"
"  hello  ".lstrip;        // "hello  "
"  hello  ".rstrip;        // "  hello"
```

## `string.squish`

Removes leading, trailing, and multiple consecutive spaces.

```javascript
"  Hello    world   ".squish;  // "Hello world"
```

## `string.chop`
Removes the last character, as Ruby's `chop` does. A `\r\n` at the end is removed as one.

```javascript
"105".chop;       // "10"
"line\r\n".chop;  // "line"
"hi😀".chop;      // "hi"
```

## `string.squeeze`
Collapses each run of the same character into one, as Ruby's `squeeze` does.

```javascript
"mississippi".squeeze;  // "misisipi"
"aaabbbaaa".squeeze;    // "aba"
```

## `string.squeeze_(...selectors)`
Like `squeeze`, but only collapses runs of characters in `selectors`, like Ruby's `squeeze("a-z")`. Selectors follow the same rules as [`delete`](#stringdeleteselectors): ranges, a leading `^` for "everything except", and several selectors meaning characters in all of them.

```javascript
"mississippi".squeeze_("sp");      // "misisipi"
"aabbcc".squeeze_("a-b");          // "abcc"
"aabbcc".squeeze_("a-z", "^b");    // "abbc"
```

## `string.blank`

Checks if the string is empty or contains only whitespace.

```javascript
"   ".blank;  // true
"hello".blank;  // false
```

## `string.empty`

Checks if the string is completely empty (not even whitespace).

```javascript
"".empty;  // true
" ".empty;  // false
```

## `string.humanize`

Removes _id from the end (if present) and replaces underscores with spaces, capitalizing the first letter.

```javascript
"user_name".humanize;  // "User name"
"post_id".humanize;    // "Post"
```

## `string.titleize (Alias: titlecase)`

Capitalizes each word in the string.

```javascript
"hello world".titleize;  // "Hello World"
```

## `string.parameterize`

Converts the string into a URL-friendly format (lowercase, hyphenated).

```javascript
"Hello, World!".parameterize;  // "hello-world"
```

## `string.chars`
Returns an array of individual characters.

```javascript
"hello".chars;  // ["h", "e", "l", "l", "o"]
"hi😀".chars;   // ["h", "i", "😀"]
```

## `string.count(substring)`

Returns the number of times substring appears in the string.

```javascript
"hello world".count("l");  // 3
```

## `string.tr(from, to)`
Replaces each character in `from` with the character in the same place in `to`, as Ruby's `tr` does. `from` and `to` follow the same rules as [`delete`](#stringdeleteselectors) selectors:

- Ranges work: `"a-y"`.
- If `to` is shorter than `from`, its last character is used for the rest.
- A leading `^` in `from` replaces every character not listed with the last character of `to`.
- An empty `to` deletes the characters instead.

```javascript
"105".tr("0", "2");         // "125"
"hello".tr("el", "ip");     // "hippo"
"hello".tr("a-y", "b-z");   // "ifmmp"
"hello".tr("^l", "*");      // "**ll*"
"hello".tr("l", "");        // "heo"
```

## `string.delete(...selectors)`

Returns a copy of the string with every character in `selectors` removed, as Ruby's `delete` does. Each selector is a set of characters, not a piece of text:

- `"?!"` removes every `?` and every `!`.
- `"a-z"` is a range.
- A leading `^` means every character except those listed. On its own, `"^"` just means `^`.
- A `-` at the start or end is a plain `-`, and `\` makes the next character plain.

With more than one selector, only characters in all of them are removed.

```javascript
"what? why?".delete("?");          // "what why"
"a?b!c".delete("?!");              // "abc"
"abcxyz".delete("a-c");            // "xyz"
"a^b".delete("^a");                // "a"
"hello world".delete("l", "lo");   // "heo word"
```

A backwards range like `"z-a"` throws a `RangeError`, and a selector that isn't a string throws a `TypeError`.

## `string.starts_with(substring)`
Checks if the string starts with the given substring.

```javascript
"hello world".starts_with("hello");  // true
```

## `string.ends_with(substring)`
Checks if the string ends with the given substring.

```javascript
"hello world".ends_with("world");  // true
```

## `string.index(pattern, start?)`
Returns the position of the first match of `pattern`, or `undefined` if there is no match (never `-1`). `pattern` can be a string or a regular expression.

Searching begins at position `start` (default `0`). A negative `start` counts back from the end of the string.

```javascript
"..#..#".index("#");      // 2
"..#..#".index("#", 3);   // 5
"#..#.".index("#", -2);   // 3
"abc123".index(/\d/);     // 3
"....".index("#");        // undefined
"😀a😀b".index("b");      // 3
```

Passing anything other than a string or regular expression throws a `TypeError`, as in Ruby.

## `string.rindex(pattern, start?)`
Returns the position of the last match of `pattern`, or `undefined` if there is no match. `pattern` can be a string or a regular expression.

Searching goes backwards from position `start` (default: the end of the string). A negative `start` counts back from the end.

```javascript
"..#..#".rindex("#");     // 5
"..#..#".rindex("#", 4);  // 2
"hello".rindex("l", -3);  // 2
"abc123".rindex(/\d/);    // 5
"hello".rindex("z");      // undefined
```

## `string.from(n)`
Returns the string from position `n` to the end. A negative `n` counts back from the end. Returns `undefined` if `n` is outside the string, as Rails does.

```javascript
"hello".from(2);    // "llo"
"hello".from(-2);   // "lo"
"hello".from(5);    // ""
"hello".from(6);    // undefined
"hi😀x".from(2);    // "😀x"
```

## `string.to(n)`
Returns the string from the start up to and including position `n`. A negative `n` counts back from the end.

```javascript
"hello".to(2);    // "hel"
"hello".to(-2);   // "hell"
"hello".to(10);   // "hello"
"hi😀x".to(2);    // "hi😀"
```

Both throw a `TypeError` if `n` isn't a whole number. That includes `undefined`, which you get from `index` when there's no match.

## `string.first`
Returns the first character of the string.

```javascript
"hello".first;   // "h"
```

## `string.first_(n)`
Returns the first n characters of the string.

```javascript
"hello".first_(2);  // "he"
"hello".first_(5);  // "hello"
```

## `string.last`
Returns the last character of the string.

```javascript
"hello".last;   // "o"
```

## `string.last_(n)`
Returns the last n characters of the string. If n is omitted, returns the last character.

```javascript
"hello".last_(2);  // "lo"
"hello".last_(5);   // "hello"
```

## `string.eql(str)`

Checks if the string is strictly equal to str.

```javascript
("hello").eql("hello"); // true
("Hello!").eql("hello"); // false
```

## `string.to_s`

Returns the string itself.

```javascript
"hello".to_s;  // "hello"
```

## `string.isBlank` & `string.blank`

`isBlank` and `blank` are aliases. Checks if the string is empty or contains only whitespace.

```javascript
"   ".isBlank;  // true
"hello".blank;  // false
```

## `string.isEmpty` & `string.empty`

`isEmpty` and `empty` are aliases. Checks if the string is completely empty (not even whitespace).

```javascript
"".isEmpty;  // true
" ".empty;   // false
```

# Array Methods

## Property Methods

### `array.first`

Returns the first element of the array.

```javascript
[1, 2, 3].first; // 1
[].first; // undefined
```

### `array.second`, `array.third`, `array.fourth`, `array.fifth`

Returns the second, third, fourth, or fifth element of the array.

```javascript
[10, 20, 30].second; // 20
[10].third; // undefined
```

### `array.forty_two`

Returns the 42nd element (index 41) of the array.

```javascript
Array(50).fill(0).map((_, i) => i + 1).forty_two; // 42
```

### `array.third_to_last`, `array.second_to_last`, `array.last`

Returns the third-to-last, second-to-last, or last element of the array.

```javascript
[1, 2, 3, 4].second_to_last; // 3
[].last; // undefined
```

### `array.empty`

Returns true if the array is empty, false otherwise.

```javascript
[].empty; // true
[1].empty; // false
```

### `array.clear`

Clears all elements from the array.

```javascript
let arr = [1, 2, 3];
arr.clear;
console.log(arr); // []
```

### `array.size`

Returns the length of the array.

```javascript
[1, 2, 3].size; // 3
```

### `array.min`, `array.max`

Returns the smallest or largest number in the array.

```javascript
[5, 3, 9].min; // 3
[5, 3, 9].max; // 9
[].min; // undefined
```

### `array.uniq`

Returns a new array with duplicate elements removed.

```javascript
[1, 2, 2, 3].uniq; // [1, 2, 3]
```

### `array.to_sentence`

Converts the array into a human-readable sentence.

```javascript
["a", "b", "c"].to_sentence; // "a, b and c"
```

### `array.compact`

Returns a new array with null and undefined values removed.

```javascript
[1, null, 2, undefined, 3].compact; // [1, 2, 3]
```

### `array.to_param`

Converts the array into a string joined by /.

```javascript
["users", 42, "edit"].to_param; // "users/42/edit"
```

## Functional Methods

### `array.any(func?)`

Returns true if at least one element satisfies func. Without func, returns true if any element is truthy the Ruby way: everything except `null`, `undefined` and `false` counts, including `0` and `""`.

```javascript
[1, 2, 3].any(x => x > 2); // true
[].any(); // false
[null, false].any(); // false
[null, 0].any(); // true
```

### `array.one(func?)`

Returns true if exactly one element satisfies func. Without func, returns true if exactly one element is truthy the Ruby way (anything except `null`, `undefined` and `false`).

```javascript
[1, 2, 3].one(x => x > 2); // true
[1, 2, 3, 4].one(x => x > 2); // false
[null, 1].one(); // true
```

### `array.sum`

Returns the sum of all elements, or applies func before summing.

```javascript
[1, 2, 3].sum; // 6
```

### `array.reject(func)`

Returns a new array without elements matching func.

[1, 2, 3, 4].reject(x => x % 2 === 0); // [1, 3]

### `array.partition(func)`

Splits the array into two: one matching func, one not.

```javascript
[1, 2, 3, 4].partition(x => x % 2 === 0); // [[2, 4], [1, 3]]
```

### `array.count(func?)`

Returns the number of elements satisfying func, or the total length.

```javascript
[1, 2, 3, 4].count(x => x % 2 === 0); // 2
[1, 2, 3].count(); // 3
```

### `array.pluck(prop)`

Extracts values of the given property from an array of objects.

```javascript
[{id: 1}, {id: 2}].pluck("id"); // [1, 2]
```

### `array.from(n)`

Returns a new array starting from index n. A negative n counts back from the end.

```javascript
[10, 20, 30, 40].from(2);   // [30, 40]
[10, 20, 30, 40].from(-1);  // [40]
[10, 20, 30, 40].from(10);  // []
[10, 20, 30, 40].from(-5);  // []
```

### `array.to(n)`

Returns a new array from the start up to and including index n. A negative n counts back from the end.

```javascript
[10, 20, 30, 40].to(1);   // [10, 20]
[10, 20, 30, 40].to(-2);  // [10, 20, 30]
[10, 20, 30, 40].to(10);  // [10, 20, 30, 40]
[10, 20, 30, 40].to(-5);  // []
```

### `array.product(arr)`

Returns all possible combinations of elements from both arrays.

```javascript
[1, 2, 3].product([4,5]); // [[1,4], [1,5], [2,4],[2,5], [3,4], [3,5]]
```

### `array.combination(n)`

Returns all possible combinations of n elements. Elements that are arrays stay whole.

```javascript
[1, 2, 3].combination(2);         // [[1,2], [1,3], [2,3]]
[[0, 2], [1, 4]].combination(2);  // [[[0,2], [1,4]]]
[1, 2, 3].combination(0);         // [[]]
[1, 2, 3].combination(4);         // []
```

### `array.repeated_permutation(n)`

Returns every ordered group of n elements, where elements can repeat, as Ruby's `repeated_permutation` does. It's the same as `product` with the array itself.

```javascript
["a", "b", "c"].repeated_permutation(2);
// [["a","a"], ["a","b"], ["a","c"], ["b","a"], ["b","b"], ["b","c"], ["c","a"], ["c","b"], ["c","c"]]
```

### `array.repeated_combination(n)`

Returns every group of n elements, where elements can repeat but order doesn't matter, as Ruby's `repeated_combination` does.

```javascript
["a", "b", "c"].repeated_combination(2);
// [["a","a"], ["a","b"], ["a","c"], ["b","b"], ["b","c"], ["c","c"]]
```

### `array.tally()`

Counts occurrences of each unique element.

```javascript
["a", "b", "a"].tally(); // { a: 2, b: 1 }
```

### `array.each_cons(n)`

Returns overlapping subarrays of size n.

```javascript
[1, 2, 3, 4].each_cons(2); // [[1,2], [2,3], [3,4]]
```

### `array.rotate(n = 1)`

Returns a rotated array by n places.

```javascript
[1, 2, 3].rotate(); // [2, 3, 1]
```

### `array.sample(n = 1)`

Returns n random elements.

```javascript
[1, 2, 3, 4].sample(2); // Random subset
```

### `array.zip(arr)`

Zips two arrays together.

```javascript
[1, 2, 3].zip(["a", "b", "c"]); // [[1, "a"], [2, "b"], [3, "c"]]
```

### `array.union(...arrs)`

Returns a merged array without duplicates.

```javascript
[1, 2].union([2, 3], [3, 4]); // [1, 2, 3, 4]
```

### `array.intersection(...arrs)`

Returns elements common to all arrays.

```javascript
[1, 2, 3].intersection([2, 3, 4]); // [2, 3]
```

### `array.minmax`

Returns a tuple of [min, max] values in the array.

```javascript
[5, 1, 9, 3].minmax; // [1, 9]
```

### `array.multiply`

Returns the product of all elements in the array.

```javascript
[1, 2, 3, 4].multiply; // 24
```

### `array.shuffle`

Returns a shuffled copy of the array.

```javascript
[1, 2, 3].shuffle; // e.g., [3, 1, 2]
```

### `array.transpose`

Transposes a 2D array (swaps rows and columns).

```javascript
[[1, 2], [3, 4]].transpose; // [[1, 3], [2, 4]]
```

### `array.sort`

Returns a sorted copy of the array (numeric sort).

```javascript
[3, 1, 2].sort; // [1, 2, 3]
```

### `array.flatten`

Flattens nested arrays completely, as Ruby's `flatten` does.

```javascript
[[1, 2], [3, [4, 5]]].flatten; // [1, 2, 3, 4, 5]
```

### `array.flatten_(depth)`

Flattens nested arrays to the given depth, like Ruby's `flatten(depth)`. With no depth, or a negative one, it flattens completely.

```javascript
[1, [2, [3, [4]]]].flatten_(1);  // [1, 2, [3, [4]]]
[1, [2, [3, [4]]]].flatten_(2);  // [1, 2, 3, [4]]
[1, [2, [3, [4]]]].flatten_();   // [1, 2, 3, 4]
```

### `array.drop(n)`

Alias for `slice(n)`. Returns elements after dropping the first n.

```javascript
[1, 2, 3, 4].drop(2); // [3, 4]
```

### `array.sort_by(func, order?)`

Sorts the array by the value returned from `func`. Pass `'desc'` as the second argument to sort in descending order.

```javascript
// Sort strings by length
["apple", "fig", "banana"].sort_by(s => s.length);
// ["fig", "apple", "banana"]

// Sort strings by length descending
["apple", "fig", "banana"].sort_by(s => s.length, 'desc');
// ["banana", "apple", "fig"]

// Sort strings by last character
["apple", "banana", "cherry"].sort_by(s => s.last);
// ["banana", "apple", "cherry"]

// Sort objects by property
const users = [
  { name: "Charlie", age: 35 },
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 }
];
users.sort_by(u => u.age);
// [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]

// Sort by computed value descending
const products = [
  { name: "Widget", price: 25, quantity: 10 },
  { name: "Gadget", price: 50, quantity: 3 },
  { name: "Gizmo", price: 15, quantity: 20 }
];
products.sort_by(p => p.price * p.quantity, 'desc');
// [Gizmo (300), Widget (250), Gadget (150)]
```

## `array.dig(...indices)`

Safely retrieves a nested value using a sequence of keys or indexes.

Returns undefined if any step in the chain is missing.

```javascript
[ { a: { b: 10 } } ].dig(0, "a", "b"); // 10
[ { a: {} } ].dig(0, "a", "c"); // undefined
```

### `array.index(value)` & `array.index(func)`

Returns the position of the first element equal to `value`, or `undefined` if there is no match (never `-1`).

Pass a function instead to get the position of the first element for which it returns true. Like `findIndex`, the function also receives each element's position.

`find_index` is an alias.

```javascript
["a", "b", "c", "b"].index("b");     // 1
[1, 2, 3, 4].index(n => n > 2);      // 2
[1, 3, 5].find_index(n => n.even);   // undefined
```

### `array.eql(arr)`

Deep-compares two arrays for equality.

Uses an element’s custom .eql method if present, otherwise strict equality (===).

```javascript
[1, 2, 3].eql([1, 2, 3]); // true
[1, 2, 3].eql([1, 2, "3"]); // false
```

### `array.filter_map(func)`

Maps the array with func and removes null/undefined values (.compact).

```javascript
[1, 2, 3].filter_map(n => (n % 2 === 0 ? n * 2 : null)); 
// [4]
```

### `array.each_with_index(func)`

Calls func with each element and its index, then returns the array, as Ruby does.

```javascript
["a", "b"].each_with_index((x, i) => console.log(`${i}: ${x}`));
// 0: a
// 1: b
// returns ["a", "b"]
```

### `array.each_with_object(obj, func)`

Iterates over the array and yields each element with the provided object.

```javascript
const acc = [];
[1, 2, 3].each_with_object(acc, (n, arr) => arr.push(n * 2));
acc; // [2, 4, 6]
```

### `array.first_(n)`

Returns the first n elements of the array.

If n < 1, returns an empty array.

```javascript
[1, 2, 3].first_(2);   // [1,2]
[1, 2, 3].first_(3);  // [1, 2, 3]
```

### `array.last_(n)`

Returns the last n elements of the array.

If n < 1, returns an empty array.

```javascript
[1, 2, 3].last_(2);   // [2, 3]
[1, 2, 3].last_(3);  // [1, 2, 3]
```

## Aliases

`collect → map`

`all → every`

`select → filter`

`each → forEach`

`detect → find`

`inject → reduce`

`delete_if → reject`

`flat_map → flatMap`

`drop → slice`

`empty → isEmpty`

# Object Methods

## `object.empty`

Checks if an object has no keys.

```javascript
({}).empty;  // true
({ a: 1 }).empty;  // false
```

## `object.size`

Returns the number of keys in the object.

```javascript
({ a: 1, b: 2 }).size;  // 2
```
`
## `object.values`

Returns an array of the object's values.

```javascript
({ a: 1, b: 2 }).values;  // [1, 2]
```

## `object.keys`

Returns an array of the object's keys.

```javascript
({ a: 1, b: 2 }).keys;  // ["a", "b"]
```

## `object.entries`

Returns an array of [key, value] pairs.

```javascript
({ a: 1, b: 2 }).entries;  // [["a", 1], ["b", 2]]
```

## `object.clear`

Removes all properties from an object (mutates it).

const obj = { a: 1, b: 2 };
obj.clear
console.log(obj);  // {}

## `object.compact`

Returns a new object with null and undefined values removed.

```javascript
({ a: 1, b: null, c: undefined }).compact;  // { a: 1 }
```

## Methods

## `object.select(func)`

Returns a new object with key-value pairs where func(key, value) is true.

```javascript
({ a: 1, b: 2 }).select(([k, v]) => v > 1);  // { b: 2 }
```

## `object.keep_if(func)`

Alias for select.

## `object.reject(func)`

Returns a new object with key-value pairs where func(key, value) is false.

```javascript
({ a: 1, b: 2 }).reject(([k, v]) => v > 1);  // { a: 1 }
```

## `object.delete_if(func)`

Alias for reject.

## `object.has_key(key)`

Checks if an object has a given key.

```javascript
({ a: 1 }).has_key("a");  // true
({ a: 1 }).has_key("b");  // false
({ 0: "b" }).has_key(0);  // true (number keys work too)
```

## `object.has_value(value)`

Checks if an object contains a given value.

```javascript
({ a: 1, b: 2 }).has_value(2);  // true
({ a: 1 }).has_value(3);  // false
```

## `object.key(value)`

Returns the first key where the value matches, or undefined if not found.

```javascript
({ a: 1, b: 2 }).key(2);  // "b"
({ a: 1 }).key(3);  // undefined
```

## `object.any([func])`

If func is provided, checks if any key-value pair matches func(key, value).
If func is omitted, returns true if the object is not empty.

```javascript
({ a: 1, b: 2 }).any();  // true
({}).any();  // false
({ a: 1, b: 2 }).any(([k, v]) => v > 1);  // true
```

## `object.except(...keys)`

Returns a new object excluding specified keys.

```javascript
({ a: 1, b: 2, c: 3 }).except("b", "c");  // { a: 1 }
```

## `object.transform_keys(func)`

Returns a new object with keys transformed by func.

```javascript
({ a: 1, b: 2 }).transform_keys(k => k.toUpperCase());  // { A: 1, B: 2 }
```

## `object.transform_values(func)`

Returns a new object with values transformed by func.

```javascript
({ a: 1, b: 2 }).transform_values(v => v * 10);  // { a: 10, b: 20 }
```

## `object.dig(...keys)`

Safely retrieves a nested value using a sequence of keys.

```javascript
({ a: { b: { c: 42 } } }).dig("a", "b", "c");  // 42
({ a: {} }).dig("a", "x");  // undefined
```

## `object.each(func)`

Iterates over each [key, value] entry, calling func.

```javascript
({ a: 1, b: 2 }).each(([k, v]) => console.log(k, v));
// Logs: "a" 1, "b" 2
```

## `object.each_key(func)`

Iterates over each key, calling func.

```javascript
({ a: 1, b: 2 }).each_key(k => console.log(k));
// Logs: "a", "b"
```

## `object.each_value(func)`

Iterates over each value, calling func.

```javascript
({ a: 1, b: 2 }).each_value(v => console.log(v));
// Logs: 1, 2
```

## `object.fetch(key)`

Returns the value for the given key.

```javascript
({ a: 1, b: 2 }).fetch("a");  // 1
```

## `object.fetch_values(...keys)`

Returns an array of values for the given keys.

```javascript
({ a: 1, b: 2, c: 3 }).fetch_values("a", "c");  // [1, 3]
```

## `object.eql(obj)`

Deep equality check between objects.

```javascript
({ a: 1, b: 2 }).eql({ a: 1, b: 2 });  // true
({ a: 1 }).eql({ a: "1" });  // false
```

## `object.to_s`

Returns a string representation of the object.

```javascript
({ a: 1, b: 2 }).to_s;  // "{ a: 1, b: 2 }"
```

## Aliases

`each_pair → each`

`filter → select`

`includes → has_key`

## Date Utilities Library

A lightweight set of extensions for working with dates, durations, and date ranges based on the Rails helper methods.
Includes:

* DateRange — iterate or inspect ranges of dates
* Duration — express time spans like (3).days or (2).months
* Prototype helpers on Date for navigation, ranges, and comparisons
* Convenience accessors like Date.today, Date.current, date.isToday
* Iterable ranges and unit-based iteration (each_day, each_month, etc.)

## DateRange

### `range.includes(date)`

Returns true if the date falls inside the range (inclusive).

```javascript
range.includes(Date.today); // true
```

### `range.each(callback, step = 1)`

Iterates day-by-day through the range, calling the callback for each date.

step controls the day increment.

```javascript
range.each(d => console.log(d));
range.each(d => console.log(d), 2); // Every 2 days
```

### `range.each_day(callback, step = 1)`

Alias for .each.

Iterates through days in the range.

```javascript
range.each_day(d => console.log(d));
```

### `range.each_week(callback, step = 1)`

Iterates through the range in weekly steps.

```javascript
range.each_week(d => console.log(d)); // Every 7 days
range.each_week(d => console.log(d), 2); // Every 14 days
```

### `range.each_month(callback, step = 1)`

Iterates month-to-month, preserving the original day when possible
(and adjusting for month length differences automatically).

```javascript
range.each_month(d => console.log(d));
```

### `range.each_quarter(callback, step = 1)`

Iterates in increments of 3 months.

```javascript
range.each_quarter(d => console.log(d));
```

### `range.each_year(callback, step = 1)`

Iterates year-to-year through the range.

```javascript
range.each_year(d => console.log(d));
```

## Duration

### `new Duration({ years, months, weeks, days, hours, minutes, seconds })`

Creates a duration object.

```javascript
const d = new Duration({ days: 3, hours: 5 });
```

### `duration.ago`

Shifts backward from Date.current.

```javascript
(3).days.ago; // 3 days before now
```

### `duration.since(date)`

Moves forward from the given date.

```javascript
(2).weeks.since(Date.today);
```

### `duration.before(date)`

Moves backward from the given date.

```javascript
(1).month.before(Date.today);
```

### `duration.after(date)`

Alias for `duration.since`.

```javascript
(6).hours.after(Date.current);
```

### `duration.until(date)`

Returns the date minus the duration.

```javascript
(10).days.until(Date.today);
```

### `duration.from_now`

Shifts forward from Date.current.

```javascript
(30).minutes.from_now;
```

### `duration.advance_from(date)`

Applies all duration components to the given date.

```javascript
new Duration({ days: 1, months: 1 }).advance_from(Date.today);
```

## Number Duration Extensions

All numbers gain convenience getters for generating a Duration:

```javascript
second, seconds
minute, minutes
hour, hours
day, days
week, weeks
month, months
year, years
```

Example usage:

```javascript
(3).days;  // Duration { days: 3 }
(1).year;  // Duration { years: 1 }
(2).weeks.from_now;
```

## Date Range Helpers

### `date.all_day`, `date.all_week`, `date.all_month`, `date.all_quarter`, `date.all_year`

Returns a DateRange covering the full period.

```javascript
Date.today.all_week.each(d => console.log(d));
```

### `date.at_beginning_of_day`, `date.at_beginning_of_month`, ... `date.at_end_of_day`, `date.at_end_of_month`, ...

Convenient accessors for the start or end of a period.

```javascript
Date.today.at_beginning_of_month;
Date.today.at_end_of_year;
```

## Named Day Predicates

```javascript
date.isYesterday, date.isToday, date.isTomorrow
```

Checks if the date falls within the corresponding day.

```javascript
Date.today.isToday; // true
```

## Static Date Helpers

```javascript
Date.current
```

Returns the current UTC date with full time precision.

```javascript
Date.current;
Date.today
```

Returns today's UTC date at midnight.

```javascript
Date.today;
Date.yesterday
Date.tomorrow
```

UTC midnight versions of today, yesterday and tomorrow.


## Date Prototype Methods

### `date.yesterday`

Returns the previous day at the beginning of day.

```javascript
Date.current.yesterday;
```

### `date.tomorrow`

Returns the next day at the beginning of day.

```javascript
Date.current.tomorrow;
```

### `date.days_in_month`

Returns the number of days in the current month.

```javascript
new Date(Date.UTC(2024, 1, 1)).days_in_month; // 29
```

### `date.advance(duration)`

Returns a new date advanced by the given duration.

```javascript
Date.today.advance({ weeks: 1 });
```

### `date.change({ year, month, day, hour, minute, second, ms })`

Returns a new date with selected UTC fields replaced.

```javascript
Date.current.change({ hour: 0, minute: 0 });
```
