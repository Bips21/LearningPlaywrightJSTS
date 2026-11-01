# Less Frequently Needed String Methods

Most everyday string work uses a small set of methods. These standard methods are useful for specific situations and may come up less often.

## `normalize()`

Unicode text can represent visually identical characters in different ways. `normalize()` converts a string to a chosen Unicode normalization form, such as NFC:

```js
const composed = "\u00F1";
const decomposed = "n\u0303";

console.log(composed === decomposed); // false
console.log(composed.normalize("NFC") === decomposed.normalize("NFC")); // true
```

Normalization helps with consistent comparison; it does not perform general language-aware text matching.

## `localeCompare()`

Use `localeCompare()` for locale-sensitive string ordering. Its result is negative, zero, or positive; do not assume it returns exactly `-1`, `0`, or `1`.

```js
const names = ["Élodie", "Ana", "Zoë"];
names.sort((left, right) => left.localeCompare(right, "en"));
```

The ordering can vary by locale and options.

## `matchAll()`

`matchAll()` returns an iterator of all matches and their capture groups. The regular expression must use the global (`g`) flag:

```js
const text = "item-12 item-34";
const matches = [...text.matchAll(/item-(\d+)/g)];

console.log(matches.map((match) => match[1])); // ["12", "34"]
```

## `replaceAll()`

`replaceAll()` replaces every occurrence of a string or a global regular-expression match:

```js
console.log("one one".replaceAll("one", "two")); // "two two"
console.log("a1b2".replaceAll(/\d/g, "#"));      // "a#b#"
```

When using a regular expression with `replaceAll()`, use the global (`g`) flag.

## `padStart()` and `padEnd()`

These methods pad a string to a requested length. They are handy for simple display formatting, but are not a substitute for locale-aware number or date formatting.

```js
console.log("7".padStart(3, "0")); // "007"
console.log("ID".padEnd(5, ".")); // "ID..."
```

## `trimStart()` and `trimEnd()`

Remove whitespace from only one end of a string:

```js
console.log("  ready  ".trimStart()); // "ready  "
console.log("  ready  ".trimEnd());   // "  ready"
```

## `String.raw()`

`String.raw()` is a tagged-template helper that reads the template's raw text, leaving escape sequences such as `\n` uninterpreted:

```js
console.log(String.raw`first\nsecond`); // "first\\nsecond"
```

Template substitutions are still evaluated; `String.raw()` only affects how the template's literal parts are read.
