const reference = "Bike rentals cost $12. Helmets are included. You can cancel online. Refunds take 5 business days.";

const examples = [
  ["Supported", "Helmets are included. Refunds take five business days.", ["supported", "supported"]],
  ["Unsupported", "The shop offers free delivery.", ["unsupported"]],
  ["Mixed", "You can cancel online, but a receipt is required.", ["supported", "unsupported"]],
  ["Contradiction", "Bike rentals cost $18. You can't cancel online.", ["contradicted", "contradicted"]],
  ["Off topic", "The museum opens at noon.", ["unsupported"]]
];

if (typeof module !== "undefined") module.exports = { reference, examples };
