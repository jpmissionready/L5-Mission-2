import { calculateCarValue } from "../carvalue";

describe("calculateCarValue : valid inputs", () => {
  test("TC1: Civic, 2020 returns 6620", () => {
    expect(calculateCarValue("Civic", 2020)).toBe(6620);
  });
  test("TC2: number only is OK", () => {
    expect(calculateCarValue("911", 2020)).toBe(2020);
  });
  test("TC3: lowercase gives the same result", () => {
    expect(calculateCarValue("civic", 2014)).toBe(6614);
  });

  test("TC4: 1899 is an error (one below the lowest year)", () => {
    expect(() => calculateCarValue("Civic", 1899)).toThrow();
  });

  test("TC5: empty model is an error", () => {
    expect(() => calculateCarValue("", 2014)).toThrow();
  });
});

describe("calculateCarValue : invalid year", () => {
  test("TC6: negative year is an error", () => {
    expect(() => calculateCarValue("Task-Force", -987)).toThrow();
  });
  test("TC7: text year is an error", () => {
    expect(() => calculateCarValue("C200", "twenty twenty")).toThrow();
  });
});
