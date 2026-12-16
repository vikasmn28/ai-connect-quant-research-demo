import { strict as assert } from "node:assert";
import { test } from "node:test";
import { compareAssets } from "./asset-analysis.js";

test("compares supported assets in the requested order", async () => {
  const results = await compareAssets(["AAPL", "MSFT"]);

  assert.deepEqual(
    results.map((result) => result.ticker),
    ["AAPL", "MSFT"],
  );

  assert.ok(results.every((result) => result.observations > 0));
});

test("rejects comparisons with fewer than two different assets", async () => {
  await assert.rejects(
    compareAssets(["AAPL"]),
    /Choose at least two different assets/,
  );

  await assert.rejects(
    compareAssets(["AAPL", "AAPL"]),
    /Choose at least two different assets/,
  );
});