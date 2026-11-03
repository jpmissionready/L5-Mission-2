import { calculateCarValue } from "../carvalue";

describe("calculateCarValue : valid inputs", () => {
  test("TC1: Civic, 2020 returns 6620", () => {
    expect(calculateCarValue("Civic", 2020)).tobe(6620);
  });
  test("TC2: number only is OK", () => {
    expect(calculateCarValue("911", 2020)).tobe(2020);
  });
});

describe("calculateCarValue : invalid year", () => {
  test("TC3: negative year is an error", () => {
    expect(() => calculateCarValue("Task-Force", -987)).toThrow();
  });
  test("TC4: text year is an error", () => {
    expect(() => calculateCarValue("C200", "twenty twenty")).toThrow();
  });
});
