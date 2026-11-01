# `charAt()` vs. `at()`

Both methods read a character at a string index. JavaScript string indexes count UTF-16 code units and start at `0`.

```js
const text = "Playwright";

console.log(text.charAt(0)); // "P"
console.log(text.at(0));     // "P"
```

## The practical difference

`at()` accepts negative indexes, counting backward from the end. `charAt()` does not:

```js
const text = "Playwright";

console.log(text.at(-1));        // "t"
console.log(text.charAt(-1));    // ""
console.log(text.charAt(99));    // ""
console.log(text.at(99));        // undefined
```

Use `at(-1)` when you want the last code unit without calculating `text.length - 1`. Use `charAt(index)` when working with older environments that do not support `at()`, or when its empty-string result for an invalid index is useful.

## Unicode note

Neither method returns a full user-perceived character in every case. Both operate on UTF-16 code units, so a character represented by a surrogate pair can be split. For example, `text.at(0)` on `"😊"` returns only the first code unit, not the complete emoji.

To iterate by Unicode code point, use `Array.from(text)` or a `for...of` loop. Even code points are not always complete visible characters: some emoji and letters with combining marks consist of multiple code points.
