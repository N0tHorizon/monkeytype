import { describe, expect, it } from "vitest";

import { __testing } from "../../../src/ts/test/engine/result-data";

describe("buildWordHistory", () => {
  it("uses target words, falls back to typed words, and normalizes non-finite bursts", () => {
    expect(
      __testing.buildWordHistory(
        ["target", ""],
        ["typed", "fallback"],
        [88.8, Infinity],
      ),
    ).toEqual([
      { word: "target", burst: 89 },
      { word: "fallback", burst: null },
    ]);
  });
});
