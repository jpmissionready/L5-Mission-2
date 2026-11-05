import { calculateDiscountRate } from "../discountrate.js";

describe("calculateDiscountRate : valid inputs", () => {
    test("TestCase1: age 41, experience 11 returns 20% discount rate", () => {
        expect(calculateDiscountRate({ age: 41, experience: 11})).toEqual({discount_rate: 20});
    });
});