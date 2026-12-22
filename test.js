const { check } = require("./checker");
const { reference, examples } = require("./examples");

function expectEqual(actual, expected) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw Error(`Expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  }
}

for (const [name, answer, expected] of examples) {
  const results = check(reference, answer);
  expectEqual(results.map(row => row.verdict), expected);
  console.log(name, results);
}

expectEqual(check("Delivery costs $4.50.", "Delivery costs $4.99."), [
  { claim: "Delivery costs $4.99", verdict: "contradicted", evidence: ["Delivery costs $4.50"] }
]);
expectEqual(check("Returns are free for members.", "Returns are free.")[0].verdict, "unsupported");
expectEqual(check(reference, "Refunds take 5 days.")[0].verdict, "unsupported");
expectEqual(check("Dogs are allowed. Dogs are not allowed.", "Dogs are allowed.")[0].verdict, "ambiguous");
expectEqual(check("", "Shipping is free.")[0].verdict, "unsupported");
expectEqual(check(reference, "   "), []);
expectEqual(check("If you join, delivery is free and pickup is free.", "Pickup is free.")[0].verdict, "unsupported");
console.log("All checks passed.");
