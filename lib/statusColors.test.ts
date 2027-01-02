import { describe, it, expect } from "vitest";
import {
  getStatusColor,
  DEFAULT_STATUS_COLOR,
  STATUS_COLORS,
} from "./statusColors";

describe("getStatusColor", () => {
  it.each(["alive", "Alive"])("ignores letter case: %s", (status) => {
    expect(getStatusColor(status)).toBe(STATUS_COLORS.alive);
  });
  it.each(["unknown", "xyz", null, undefined])(
    "returns default status color for %s",
    (status) => {
      expect(getStatusColor(status)).toBe(DEFAULT_STATUS_COLOR);
    },
  );
});
