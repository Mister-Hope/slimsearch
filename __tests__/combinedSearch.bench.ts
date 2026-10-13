import { test } from "vitest";

import { index, search } from "./__fixtures__/store.js";

test("search", async ({ bench }) => {
  await bench.compare(
    bench('search("virtute conoscienza", { fuzzy: 0.2, prefix: true })', () => {
      search(index, "virtute conoscienza", {
        fuzzy: 0.2,
        prefix: true,
      });
    }),
    bench('search("virtu", { fuzzy: 0.2, prefix: true })', () => {
      search(index, "virtu", {
        fuzzy: 0.2,
        prefix: true,
      });
    }),
  );
});
