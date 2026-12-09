# Learning JavaScript & Playwright

A hands-on learning project for building JavaScript fundamentals and progressing toward browser automation with Playwright and TypeScript. The repository is organized as numbered chapters with small, runnable examples and practice questions.

<p align="center">
  <img src="assets/images/javascript-learning-map.svg" alt="JavaScript learning path from syntax and values through conditions, loops, functions, and browser automation" width="100%">
</p>

## Table of Contents

- [Project Overview](#project-overview)
- [Chapter-by-Chapter Learning Guide](#chapter-by-chapter-learning-guide)
- [Supplementary Learning Folders](#supplementary-learning-folders)
- [Chapter Diagrams](#chapter-diagrams)
- [JavaScript Examples](#javascript-examples)
- [Practice Tasks](#practice-tasks)
- [Concept Diagrams](#concept-diagrams)
- [Playwright Learning Roadmap](#playwright-learning-roadmap)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)

## Project Overview

Start with JavaScript syntax, values, and operators; then practice conditions, switch statements, and loops. Prompt-engineering and QA materials provide a testing perspective. The diagrams on this page illustrate key concepts and a suggested path from language fundamentals to Playwright.

| Area | What you will learn |
| --- | --- |
| JavaScript fundamentals | Runtime basics, identifiers, values, operators, input, and control flow |
| Practice | Short examples and questions grouped into numbered chapters |
| QA foundations | RICEPOT prompt engineering, problem statements, and anti-hallucination techniques |
| Next step | A learning roadmap for functions, TypeScript, and Playwright browser testing |

## Chapter-by-Chapter Learning Guide

| Chapter | Learning topics | Start here |
| --- | --- | --- |
| [00 · Prompt Engineering](00_Chapter_Prompt_Eng/Selenium_Framework/) | RICEPOT framework, prompts, problem statements, anti-hallucination strategies, and a reusable QA template | [Generic QA template](00_Chapter_Prompt_Eng/Selenium_Framework/04_RICEPOT_Generic_QA_Template.md) |
| [01 · JavaScript Basics](01_Chapter_JS_Basics/) | Hello World and arithmetic | [Hello World](01_Chapter_JS_Basics/01_HelloWorld.js) |
| [02 · Keywords & Identifiers](02_Chapter_JS_Keywords_Identifiers/) | JavaScript engine, declarations, keywords, naming rules, and comments | [Identifier rules](02_Chapter_JS_Keywords_Identifiers/06_keyword_identifier_rules.js) |
| [03 · Literals](03_Chapter_JS_Literals/) | Numbers, booleans, strings, null, undefined, BigInt, and special numeric values | [Special numeric values](03_Chapter_JS_Literals/17_Special_Numeric_Values.js) |
| [04 · Operators](04_Chapter_JS_Operators/) | Assignment, arithmetic, comparison, logical, string, ternary, and `typeof` operators | [Arithmetic operators](04_Chapter_JS_Operators/21_Arithmetic_Op.js) |
| [05 · Increment & Decrement](05_Chapter_JS_Increment%26Decrement_Operators/) | Prefix and postfix updates, nullish coalescing, and practice questions | [Nullish coalescing](05_Chapter_JS_Increment%26Decrement_Operators/45_Nullish_Coalescing.js) |
| [06 · If / Else Conditions](06_Chapter_If_Else_Statement_Condition/) | `if`, `if/else`, nested branches, and multiple conditions | [Nested conditions](06_Chapter_If_Else_Statement_Condition/47_If_Else_Nested.js) |
| [07 · Switch](07_Chapter_Switch/) | `switch`, grouped cases, and practical decision-making examples | [API status switch](07_Chapter_Switch/53_API_Switch.js) |
| [08 · User Input](08_Chapter_JS_UserInput/) | Browser prompts, Node.js readline, synchronous prompts, and standard input | [Read standard input](08_Chapter_JS_UserInput/62_FS_readfile.js) |
| [09 · For Loops](09_Chapter_Loops/) | Repetition, loop initialization/condition/update, and practice questions | [For loop](09_Chapter_Loops/64_For_Loop.js) |
| [10 · While Loops](10_Chapter_While_Loop/) | Condition-first loops, counters, and breaking out of a loop | [While loop](10_Chapter_While_Loop/70_ICU.js) |
| [11 · Do…While Loops](11_Chapter__Do_While_Loop/) | Body-first repetition, nested loops, and comparison with `while` | [Do…while vs. while](11_Chapter__Do_While_Loop/75.IQ.js) |
| [12 · Arrays](12_Chapter_Arrays/) | Creating, accessing, modifying, searching, sorting, slicing, combining, copying, destructuring, and transforming arrays | [Array sorting](12_Chapter_Arrays/90_Array_Sorting.js) |
| [13 · Functions](13_Chapter_Functions/) | Function declarations, expressions, arrow functions, IIFE, arguments, return values, and spread arguments | [Function examples](13_Chapter_Functions/101_Function.js) |
| [14 · `var`, `let`, `const` & Hoisting](14_Chapter_Var_Let_Const_Hoisting/) | Declarations, scope, hoisting, temporal dead zones, and `typeof` edge cases | [Hoisting](14_Chapter_Var_Let_Const_Hoisting/121_Var_Hoisting.js) |
| [15 · Closures](15_Chapter_Function_Closure/) | Lexical scope and closure behavior | [Closure example](15_Chapter_Function_Closure/128_Closure.js) |
| [16 · Strings](16_Chapter_String/) | String creation, built-in methods, and searching | [String methods](16_Chapter_String/130_String_fn.js) |
| [17 · Objects](17_Chapter_Object_JS/) | Object creation, copies, configuration, pass-by-reference/value, and deep versus shallow copies | [Object examples](17_Chapter_Object_JS/132_Objects.js) |
| [18 · Multi-Dimensional Arrays](18_Chapter_Multi_Dimensional_Array/) | 2D arrays, array functions, and nested-array patterns | [2D array](18_Chapter_Multi_Dimensional_Array/141_2D_Array.js) |
| [19 · Callbacks](19_Chapter_Callback/) | Synchronous and asynchronous callbacks, callback hell, and practical QA examples | [Callback examples](19_Chapter_Callback/147_Callback.js) |
| [20 · Promises](20_Chapter_Promise/) | Promise creation, settlement, `all`, `allSettled`, and `race` | [Promises](20_Chapter_Promise/155_Promise.js) |
| [21 · Async/Await](21_Chapter_Async_Await/) | Async functions, sequential and parallel work, and Playwright examples | [Async/await](21_Chapter_Async_Await/162_Async_Await.js) |
| [22 · Export & Import](22_Chapter_Export_Import/) | JavaScript modules, exports, imports, utilities, and logger examples | [Module example](22_Chapter_Export_Import/172_Export_Import.js) |
| [23 · Classes & Objects](23_Chapter_Class_Objects/) | Class syntax and object-oriented basics | [Class example](23_Chapter_Class_Objects/175_Class.js) |
| [24 · Playwright](24_Playwright/) | Playwright test setup, configuration, and an example test | [Example test](24_Playwright/tests/example.spec.ts) |
| [25 · Constructors](25_Class_Object_Constructor/) | Constructors, access modifiers, static members, and real-world examples | [Constructor example](25_Class_Object_Constructor/176_Cons.js) |
| [26 · Encapsulation](26_OOPS_Encapsulation/) | Encapsulation patterns and practice questions | [Encapsulation example](26_OOPS_Encapsulation/188_Encapsulation.js) |
| [27 · Inheritance](27_OOPS_Inheritence/) | Single, multilevel, multiple, hierarchical, and hybrid inheritance patterns | [Inheritance example](27_OOPS_Inheritence/01_Single_Inheritence/195_Single_Inherit.js) |
| [28 · Polymorphism](28_Polymorphism/) | Runtime polymorphism examples | [Polymorphism example](28_Polymorphism/Run_Time/207_RTP.js) |
| [29 · Interview Questions](29_IQ/) | Additional JavaScript interview-practice programs | [Practice 209](29_IQ/209.js) |
| [30 · TypeScript Basics](30_Typescript/) | TypeScript introduction and typed JavaScript fundamentals | [TypeScript hello world](30_Typescript/213.ts) |
| [31 · TypeScript Types & Functions](31_Typescript/) | Primitive types, arrays, annotations, function signatures, and `never` | [Primitive types](31_Typescript/215_Basic.ts) |

## Supplementary Learning Folders

These resources complement the numbered JavaScript chapters:

| Folder | What it contains |
| --- | --- |
| [`00_learning/`](00_learning/) | Notes comparing `charAt()` and `at()`, explaining object references and copies, and introducing less frequently used string methods: [charAt() vs. at()](00_learning/chatAt_vs_At_string.md), [object references and copies](00_learning/object_reference_copy_eli5.html), and [rarely needed string methods](00_learning/rarely_needed_string_methods.md) |
| [`DeepEval/`](DeepEval/) | Reserved for future AI testing and evaluation learning; no learning materials have been added yet |

### Chapter Diagrams

Each chapter has a matching visual. The conditions and while-loop chapters reuse the existing condition and loop diagrams; the other chapter diagrams are original assets in `assets/images/`.

| Chapter | Learning visual |
| --- | --- |
| 00 · Prompt Engineering | <img src="assets/images/ch00-ricepot-prompt-framework.svg" alt="RICE-POT prompt components: Role, Instructions, Context, Examples, Parameters, Output, and Tone" width="320"> |
| 01 · JavaScript Basics | <img src="assets/images/ch01-node-runs-file.svg" alt="JavaScript file executed by Node.js and displayed in a terminal" width="320"> |
| 02 · Keywords & Identifiers | <img src="assets/images/ch02-js-engine-identifiers.svg" alt="JavaScript source parsed by an engine, with identifiers naming values" width="320"> |
| 03 · Literals | <img src="assets/images/ch03-javascript-value-types.svg" alt="JavaScript number, string, boolean, undefined, null, and BigInt examples" width="320"> |
| 04 · Operators | <img src="assets/images/ch04-javascript-operators.svg" alt="Arithmetic, comparison, logical, conditional, and assignment operator examples" width="320"> |
| 05 · Increment & Decrement | <img src="assets/images/ch05-increment-decrement.svg" alt="Prefix and postfix increment order plus nullish coalescing fallback" width="320"> |
| 06 · If / Else Conditions | <img src="assets/images/condition-flow.svg" alt="Condition flow branching to true or false before the program continues" width="320"> |
| 07 · Switch | <img src="assets/images/ch07-switch-branches.svg" alt="Switch expression matched to explicit cases or a default branch" width="320"> |
| 08 · User Input | <img src="assets/images/ch08-user-input.svg" alt="Browser and Node.js input sources flowing into read, convert, validate, and use steps" width="320"> |
| 09 · For Loops | <img src="assets/images/ch09-for-loop.svg" alt="For-loop initialization, condition, body, update, and exit flow" width="320"> |
| 10 · While Loops | <img src="assets/images/loop-flow.svg" alt="While-loop initialization, condition check, repeated body, update, and exit" width="320"> |
| 11 · Do…While Loops | <img src="assets/images/ch11-do-while-loop.svg" alt="Do-while loop runs its body before checking whether to repeat" width="320"> |
| 12 · Arrays | <img src="assets/images/ch12-array-operations.svg" alt="Array elements and access, modification, search, iteration, and transformation operations" width="320"> |

## JavaScript Examples

Run an individual example from the repository root with Node.js:

```sh
node 01_Chapter_JS_Basics/01_HelloWorld.js
node 04_Chapter_JS_Operators/21_Arithmetic_Op.js
node 06_Chapter_If_Else_Statement_Condition/47_If_Else_Nested.js
node 09_Chapter_Loops/64_For_Loop.js
node 10_Chapter_While_Loop/70_ICU.js
node 11_Chapter__Do_While_Loop/75.IQ.js
node 12_Chapter_Arrays/89_Array_Transform.js
node 12_Chapter_Arrays/90_Array_Sorting.js
node 12_Chapter_Arrays/93_Array_slicing.js
node 12_Chapter_Arrays/100_Swap.js
```

Each file is a standalone example. Some files in the user-input chapter wait for terminal input; `59_UI.js` uses the browser's `prompt()` API, and `61_Prompt_Sync.js` requires the separate `prompt-sync` package.

## Practice Tasks

The `Oct_Task/` folder contains standalone exercises for greeting a user, reading input, printing a multiplication table, FizzBuzz, grade calculation, and triangle classification. Input-driven tasks read from standard input; for example:

```sh
node "Oct_Task/04.FizzBuzz.js"
```

Enter a positive integer, then send end-of-input to finish.

## Concept Diagrams

### Conditions

An `if/else` statement selects a branch based on a condition, then rejoins the normal program flow.

<p align="center">
  <img src="assets/images/condition-flow.svg" alt="Flowchart showing a condition choosing a true or false branch before program flow continues" width="100%">
</p>

### Loops

A `for` or `while` loop checks its condition before each iteration. A `do...while` loop runs its body once before its first check.

<p align="center">
  <img src="assets/images/loop-flow.svg" alt="Loop flowchart showing initialization, condition checking, a repeated body, counter update, and loop exit" width="100%">
</p>

### Functions

Functions group reusable logic behind parameters and can return a value. Start with the declarations and function forms in Chapter 13, then continue with closures and modern module syntax.

<p align="center">
  <img src="assets/images/function-anatomy.svg" alt="Function diagram showing arguments passed to parameters, processed by a function body, and returned as a result" width="100%">
</p>

## Playwright Learning Roadmap

The repository now includes a Playwright project setup in [24_Playwright/](24_Playwright/). After practicing the JavaScript chapters, use the local setup and continue through TypeScript and the steps below:

1. **Prepare:** Learn TypeScript basics and install Playwright with its supported test runner.
2. **Set up:** Create a test project and install the browsers needed for your tests.
3. **Interact:** Practice pages, locators, actions, navigation, and resilient selectors.
4. **Verify:** Add web-first assertions, fixtures, reusable setup, and organized tests.
5. **Deliver:** Review reports and traces, configure cross-browser projects, and run tests in continuous integration.

<p align="center">
  <img src="assets/images/playwright-roadmap.svg" alt="Five-step Playwright roadmap from JavaScript and TypeScript foundations through setup, browser interactions, assertions, reports, and CI" width="100%">
</p>

For current installation and API guidance, see the [official Playwright documentation](https://playwright.dev/docs/intro).

## Getting Started

1. Install [Node.js](https://nodejs.org/).
2. Clone this repository and open a terminal in its root folder.
3. Run one of the examples above with `node`.
4. Follow the chapters in order, experimenting with the examples as you go.
5. For the Playwright exercises, run `npm install` from [24_Playwright/](24_Playwright/) and use the scripts or Playwright CLI described in that project's configuration.

The JavaScript examples require Node.js 18 or later and mostly use Node.js built-ins. `61_Prompt_Sync.js` requires the separate `prompt-sync` package.

## Project Structure

```text
.
|-- .gitignore
|-- README.md
|-- package.json
|-- package-lock.json
|-- assets/
|   `-- images/
|       |-- ch00-ricepot-prompt-framework.svg
|       |-- ch01-node-runs-file.svg
|       |-- ch02-js-engine-identifiers.svg
|       |-- ch03-javascript-value-types.svg
|       |-- ch04-javascript-operators.svg
|       |-- ch05-increment-decrement.svg
|       |-- ch07-switch-branches.svg
|       |-- ch08-user-input.svg
|       |-- ch09-for-loop.svg
|       |-- ch11-do-while-loop.svg
|       |-- ch12-array-operations.svg
|       |-- condition-flow.svg
|       |-- function-anatomy.svg
|       |-- javascript-learning-map.svg
|       |-- loop-flow.svg
|       `-- playwright-roadmap.svg
|-- 00_Chapter_Prompt_Eng/
|   `-- Selenium_Framework/
|       |-- 00_RICEPOT_Fullform.md
|       |-- 01_RICEPOT_Prompt.md
|       |-- 02_Problem_Statement.md
|       |-- 03_Anti_Hallucination.md
|       `-- 04_RICEPOT_Generic_QA_Template.md
|-- 00_learning/
|   |-- chatAt_vs_At_string.md
|   |-- object_reference_copy_eli5.html
|   `-- rarely_needed_string_methods.md
|-- DeepEval/
|   `-- .gitkeep
|-- 01_Chapter_JS_Basics/
|   |-- 01_HelloWorld.js
|   `-- 02_Math.js
|-- 02_Chapter_JS_Keywords_Identifiers/
|   |-- 03_js_engine.js
|   |-- 04_let_engine.js
|   |-- 05_Keyword_Identifier.js
|   |-- 06_keyword_identifier_rules.js
|   |-- 07_Identifier_Rules.js
|   |-- 08_Comments.js
|   `-- 09_IQ.js
|-- 03_Chapter_JS_Literals/
|   |-- 10_Literal.js
|   |-- 11_Numberal.js
|   |-- 12_Null_Undefined.js
|   |-- 13_Null.js
|   |-- 14.Literals.js
|   |-- 15_Number_Part01.js
|   |-- 16_Number_Part02.js
|   |-- 17_Special_Numeric_Values.js
|   `-- 18_Undefined.js
|-- 04_Chapter_JS_Operators/
|   |-- 19_Arch.js
|   |-- 20_Assignment_Op.js
|   |-- 21_Arithmetic_Op.js
|   |-- 22_Comparison_Op.js
|   |-- 23_Logical_Op.js
|   |-- 24_Confusing_Comparison_Op.js
|   |-- 25_CC.js
|   |-- 26_Questions.js
|   |-- 27_String.js
|   |-- 28_Ternary_Op.js
|   |-- 29_Ternary_Operator.js
|   |-- 30_IQ.js
|   |-- 31_IQ.js
|   |-- 32_IQ.js
|   |-- 33_IQ.js
|   |-- 34_Nested_Ternary.js
|   |-- 35_IQ.js
|   |-- 36_IQ.js
|   `-- 37_TypeOf.js
|-- 05_Chapter_JS_Increment&Decrement_Operators/
|   |-- 38_ID_Pre_Increment.js
|   |-- 39_ID_Post_Increment.js
|   |-- 40_IQ.js
|   |-- 41_IQ.js
|   |-- 42_IQ.js
|   |-- 43_Decrement.js
|   |-- 44_DE.js
|   `-- 45_Nullish_Coalescing.js
|-- 06_Chapter_If_Else_Statement_Condition/
|   |-- 46_IF.js
|   |-- 47_If_Else_Nested.js
|   |-- 48_Ternary_Op_If_Else.js
|   `-- 49.Multiple_If_Else.js
|-- 07_Chapter_Switch/
|   |-- 50_Switch.js
|   |-- 51_IQ.js
|   |-- 52_IQ.js
|   |-- 53_API_Switch.js
|   |-- 54_Switch_Group.js
|   |-- 55_IQ.js
|   |-- 56_IQ.js
|   |-- 57_IQ.js
|   `-- 58_IQ.js
|-- 08_Chapter_JS_UserInput/
|   |-- 59_UI.js
|   |-- 60_Node_UI.js
|   |-- 61_Prompt_Sync.js
|   `-- 62_FS_readfile.js
|-- 09_Chapter_Loops/
|   |-- 63_Loop.js
|   |-- 64_For_Loop.js
|   |-- 65_For_Loop_.js
|   |-- 66_IQ.js
|   |-- 67_IQ.js
|   |-- 68_IQ.js
|   `-- 69_IQ.js
|-- 10_Chapter_While_Loop/
|   |-- 70_ICU.js
|   |-- 71_IQ.js
|   |-- 72_IQ.js
|   `-- 73_IQ_Break.js
|-- 11_Chapter__Do_While_Loop/
    |-- 74_IQ.js
    |-- 75.IQ.js
    |-- 76_Nested.js
    `-- 77_IQ.js
|-- 12_Chapter_Arrays/
|   |-- 78_Arrays.js
|   |-- 79_Array.js
|   |-- 80_Array.js
|   |-- 81_Array.js
|   |-- 82_Create.js
|   |-- 83_Access_Modify.js
|   |-- 84_Adding_Removing.js
|   |-- 85_Array.js
|   |-- 86_Searching.js
|   |-- 87_Find.js
|   |-- 88_Iterate.js
|   |-- 89_Array_Transform.js
|   |-- 90_Array_Sorting.js
|   |-- 91_Array_Sorting.js
|   |-- 91_Lexicographic_Explaination.md
|   |-- 92_Array_Normal_Soting.js
|   |-- 93_Array_slicing.js
|   |-- 93_Slice_Explained.md
|   |-- 94_Array_Concat.js
|   |-- 95_Array_Check.js
|   |-- 96_Array_Transform.js
|   |-- 97_Array_copy.js
|   |-- 98_Array_Destructing.js
|   |-- 99_Array_Destruct.js
|   `-- 100_Swap.js
|-- 13_Chapter_Functions/
|-- 14_Chapter_Var_Let_Const_Hoisting/
|-- 15_Chapter_Function_Closure/
|-- 16_Chapter_String/
|-- 17_Chapter_Object_JS/
|-- 18_Chapter_Multi_Dimensional_Array/
|-- 19_Chapter_Callback/
|-- 20_Chapter_Promise/
|-- 21_Chapter_Async_Await/
|-- 22_Chapter_Export_Import/
|-- 23_Chapter_Class_Objects/
|-- 24_Playwright/
|-- 25_Class_Object_Constructor/
|-- 26_OOPS_Encapsulation/
|-- 27_OOPS_Inheritence/
|-- 28_Polymorphism/
|-- 29_IQ/
|-- 30_Typescript/
|-- 31_Typescript/
|-- Oct_Task/
    |-- 01.Hello World.js
    |-- 02.How to Take Input from Users.js
    |-- 03.Table Print using System.out.printf.js
    |-- 04.FizzBuzz.js
    |-- 05.Grade Calculator.js
    `-- 07.Triangle Classifier.js
```
