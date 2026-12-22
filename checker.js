// Keep word order, units, conditions and punctuation that can change meaning.
function claims(text) {
  const boundary = /(?:[.!?](?=\s|$)|[;\n])+/;
  const conjunction = /,?\s+(?:but|and)\s+(?=(?:\S+\s+){1,3}(?:is|are|can|must|will|costs?|takes?|requires?)\b)/i;
  // Splitting a conditional could make a limited benefit look universal.
  return text.split(boundary)
    .flatMap(line => /\b(if|unless|when|provided|only|except)\b/i.test(line)
      ? [line] : line.split(conjunction))
    .map(part => part.trim().replace(/^[-*•]\s+/, ""))
    .filter(Boolean);
}

function normalize(text) {
  return text.toLowerCase()
    .replace(/’/g, "'")
    .replace(/\bcan't\b/g, "cannot")
    .replace(/\bcannot\b/g, "can not")
    .replace(/\b(is|are|do|does)n't\b/g, "$1 not")
    .replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)\b/g,
      word => String("zero one two three four five six seven eight nine ten".split(" ").indexOf(word)))
    .replace(/\s+/g, " ").trim();
}

// Only compare values when both statements use the same fixed-value wording.
function conflicts(a, b) {
  const positive = s => s.replace(/\b(is|are|can|do|does) not\b/, "$1");
  if (a !== b && (positive(a) === b || positive(b) === a)) return true;

  const fixed = /^(.+ (?:costs?|takes?|is|are) (?:[$£€])?)(\d+(?:\.\d+)?)(%| (?:business )?(?:days?|hours?|weeks?))?$/;
  const x = a.match(fixed);
  const y = b.match(fixed);
  return x && y && x[1] === y[1] && x[3] === y[3] && Number(x[2]) !== Number(y[2]);
}

function check(reference, answer) {
  const policy = claims(reference).map(text => ({ text, key: normalize(text) }));
  return claims(answer).map(claim => {
    const key = normalize(claim);
    const match = policy.find(line => line.key === key);
    const conflict = policy.find(line => conflicts(line.key, key));
    if (match && conflict) {
      return { claim, verdict: "ambiguous", evidence: [match.text, conflict.text] };
    }
    if (match) return { claim, verdict: "supported", evidence: [match.text] };
    if (conflict) return { claim, verdict: "contradicted", evidence: [conflict.text] };
    return { claim, verdict: "unsupported", evidence: [] };
  });
}

if (typeof module !== "undefined") module.exports = { check };
