import { test } from "vitest";

import { index, loadJSONIndex } from "./__fixtures__/store.js";

const json = JSON.stringify(index);

test("loadJSONIndex", async ({ bench }) => {
  await bench("loadJSONIndex(json, options)", () => {
    loadJSONIndex(json, { fields: ["txt"] });
  }).run();
});
