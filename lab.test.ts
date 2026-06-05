import { describe, expect, it } from "@jest/globals";
import { addStr } from "./lab";

describe("return 0 as sum of empty string", () => {
  it("return 0 for empty string", () => {
    expect(addStr("")).toBe(0);
  });
});

describe("return number as in the string", () => {
  it("return 1 for '1'", () => {
    expect(addStr("1")).toBe(1);
  });

  it("return 7 for '7'", () => {
    expect(addStr("7")).toBe(7);
  });
});

describe("return sum of 2 numbers", () => {
  it("return 3 for '1,2'", () => {
    expect(addStr("1,2")).toBe(3);
  });

  it("return 9 for '2,7'", () => {
    expect(addStr("2,7")).toBe(9);
  });
});

describe("return sum of unknown numbers", () => {
  it("return 6 for '1,2,3'", () => {
    expect(addStr("1,2,3")).toBe(6);
  });

  it("return 14 for '1,3,4,6'", () => {
    expect(addStr("1,3,4,6")).toBe(14);
  });
});

describe("handle new line ", () => {
  it("return 6 for '1\n2,3'", () => {
    expect(addStr("1\n2,3")).toBe(6);
  });

  it("return 14 for '1\n3,4\n6'", () => {
    expect(addStr("1\n3,4\n6")).toBe(14);
  });
});

describe("negatives not allowed ", () => {
  it("throw an exception for negative values", () => {
    expect(()=>addStr("1\n2,-3")).toThrow("negatives not allowed: -3");
  });

  it("throw an exception for negative values", () => {
    expect(()=>addStr("-1\n3,-4\n-6")).toThrow("negatives not allowed: -1,-4,-6");
  });
});