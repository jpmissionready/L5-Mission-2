import { calculateDiscountRate } from "../discountrate.js";

// Valid Inputs
describe("calculateDiscountRate : valid inputs", () => {
    test("TestCase1: age 41, experience 11 returns 20% discount rate", () => {
        expect(calculateDiscountRate({ age: 41, experience: 11})).toEqual({discount_rate: 20});
    });
});
describe("calculateDiscountRate : valid inputs", () => {
    test("TestCase2: age 40, experience 9 returns 15% discount rate", () => {
        expect(calculateDiscountRate({ age: 40, experience: 9})).toEqual({discount_rate: 15});
    });
});
describe("calculateDiscountRate : valid inputs", () => {
    test("TestCase3: age 26, experience 6 returns 10% discount rate", () => {
        expect(calculateDiscountRate({ age: 26, experience: 6})).toEqual({discount_rate: 10});
    });
});
describe("calculateDiscountRate : valid inputs", () => {
    test("TestCase4: age 26, experience 4 returns 5% discount rate", () => {
        expect(calculateDiscountRate({ age: 26, experience: 4})).toEqual({discount_rate: 5});
    });
});
describe("calculateDiscountRate : valid inputs", () => {
    test("TestCase5: age 24, experience 2 returns 0% discount rate", () => {
        expect(calculateDiscountRate({ age: 24, experience: 2})).toEqual({discount_rate: 0});
    });
});
// Invalid Inputs
// describe("calculateDiscountRate : invalid inputs", () => {
//     test("TestCase6: age -30, experience -6 returns: Error", () => {
//         expect(() => calculateDiscountRate({ age: -30, experience: -6})).toThrow();
//     });
// });
// describe("calculateDiscountRate : invalid inputs", () => {
//     test("TestCase7: age thirty, experience six returns: Error", () => {
//         expect(() => calculateDiscountRate({ age: "thirty", experience: "six"})).toThrow();
//     });
// });