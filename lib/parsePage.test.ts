import { describe, it, expect } from "vitest";
import { parsePage } from "./parsePage";

describe("parsePage", () => {
  it("returns the number for a valid page", () => {
    expect(parsePage("3")).toBe(3);
  });

  it.each([undefined, "abc", "-2", "0", "2.5"])(
    "falls back to 1 for invalid input: %s",
    (input) => {
      expect(parsePage(input)).toBe(1);
    },
  );
});
