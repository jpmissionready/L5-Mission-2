import { calculateCarValue } from "../carvalue";

describe("calculateCarValue : valid inputs", () => {
  test("TC1: Civic, 2020 returns 6620", () => {
    expect(calculateCarValue("Civic", 2020)).tobe(6620);
  });
});
