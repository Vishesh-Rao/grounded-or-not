# Grounded or not?

Check a support answer against a short policy, one claim at a time. Everything runs locally with no dependencies or API keys.

## Try it

Open `index.html` in a browser to edit both texts, or run the five examples and regression tests with Node.js 18 or later from the project directory.

```sh
node test.js
```

The command prints the verdicts and exits with an error if a check fails. The examples in `examples.js` cover supported, unsupported, mixed, contradictory and off-topic answers.

## Use the function

```js
const { check } = require("./checker");
check("You can cancel online.", "You can cancel online, but a receipt is required.");
// [
//   { claim: "You can cancel online", verdict: "supported", evidence: ["You can cancel online"] },
//   { claim: "a receipt is required", verdict: "unsupported", evidence: [] }
// ]
```

## How it decides

The checker splits both texts at sentence boundaries, line breaks, semicolons and some independent clauses joined by “and” or “but”. It keeps common conditional sentences together. It compares entire statements after normalizing case, spacing, common contractions and number words from one to ten.

- **Supported** means a normalized policy statement matches.
- **Contradicted** means a statement differs by a recognized negation or a fixed value with the same wording and units.
- **Ambiguous** means the policy contains both a match and a conflict.
- **Unsupported** means no rule found evidence either way. This includes unrelated claims.

Each match or conflict includes the original policy wording without the sentence delimiter. Matching whole statements helps preserve qualifiers like “for members” and “business days”.

## Where it fails

“Helmets come with every rental” misses “Helmets are included.” A heading like “Members only” on a separate line can also cause a false positive because the checker treats each line independently. It does not infer which facts an answer must mention.

With more time I would carry section headings into each claim and test pairs of nearly identical policies with different eligibility rules. That would address the more costly error of approving a promise the customer cannot use.
