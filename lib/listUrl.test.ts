import { describe, it, expect } from "vitest";
import { buildListUrl, parseStatus } from "./listUrl";

describe("parseStatus", () => {
  it.each(["alive", "dead", "unknown"])(
    "returns %s as a valid status",
    (status) => {
      expect(parseStatus(status)).toBe(status);
    },
  );
  it.each(["xyz", undefined, ""])(
    "returns undefined for invalid status: %s",
    (status) => {
      expect(parseStatus(status)).toBeUndefined();
    },
  );
});

describe("buildListUrl", () => {
  it("returns root path without params", () => {
    expect(buildListUrl({})).toBe("/");
  });
  it("adds name to query string", () => {
    expect(buildListUrl({ name: "rick" })).toBe("/?name=rick");
  });
  it("skips page 1", () => {
    expect(buildListUrl({ name: "rick", status: "alive", page: 1 })).toBe(
      "/?name=rick&status=alive",
    );
  });
  it("adds name, status and page to query string", () => {
    expect(buildListUrl({ name: "rick", status: "alive", page: 2 })).toBe(
      "/?name=rick&status=alive&page=2",
    );
  });
  it("skips empty name", () => {
    expect(buildListUrl({ name: "", status: "alive" })).toBe("/?status=alive");
  });
});
