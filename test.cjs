// Run with node test.cjs. Exercise the decoder shipped in index.html.
const { readFileSync } = require("node:fs");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const page = readFileSync(__dirname + "/index.html", "utf8");
const start = page.indexOf("const states =");
const end = page.indexOf("const input =", start);
assert(start >= 0 && end > start);
const decode = vm.runInNewContext(page.slice(start, end) + "\ndecode");
const cin = "L17110MH1973PLC019786";
const company = decode(cin);
assert.equal(company.errors.length, 0);
assert.deepEqual(
  [...company.values],
  [
    "Company",
    "Listed",
    "Maharashtra",
    "1973",
    "Public limited",
    "17110",
    "019786",
  ],
);
for (const code of ["PTC", "OPC", "GOI", "SGC", "NPL"]) {
  const row = decode("U12345KA2020" + code + "000001");
  assert.equal(row.errors.length, 0);
  assert.equal(row.values[1], "Unlisted");
  assert.equal(row.values[2], "Karnataka");
  assert.equal(row.values[6], "000001");
}
const llp = decode("AAA-1234");
assert.equal(llp.errors.length, 0);
assert.equal(llp.values[0], "LLP");
assert.equal(llp.values[2], "Not encoded");
assert.equal(llp.values[3], "Not encoded");
for (const [id, expected] of [
  [cin.slice(1), /21 characters/],
  [cin.replace("L1", "X1"), /Position 1/],
  [cin.replace("17110", "17X10"), /Industry/],
  [cin.replace("MH", "XX"), /state/],
  [cin.replace("1973", "9999"), /Year/],
  [cin.replace("PLC", "XYZ"), /type/],
  [cin.replace("019786", "01978X"), /Registration/],
  ["AAA1234", /hyphen/],
  ["A1A-1234", /letters/],
  ["AAA-123X", /digits/],
  ["AAA-12 4", /spaces/],
])
  assert.match(decode(id).errors.join(" "), expected, id);
assert(decode("X12345XX9999XYZ12345X").errors.length >= 5);
console.log("All 19 decoder cases passed.");
