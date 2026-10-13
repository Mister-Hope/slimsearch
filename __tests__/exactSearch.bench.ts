import { test } from "vitest";

import { _index } from "./__fixtures__/store.js";

test("get", async ({ bench }) => {
  await bench('get("virtute")', () => {
    _index.get("virtute");
  }).run();
});
