import { calculateQuote } from "../quote.js";

describe(`Unit tests for API 3 (Convert "Car Value" and "Risk Rating" to a "Quote")`, () => {
  it("expects 6614, 5 to return 27.5, 330", () => {
    expect(calculateQuote({ car_value: 6614, risk_rating: 5 })).toEqual({
      monthly_premium: 27.5,
      yearly_premium: 330,
    });
  });
  describe("boundary cases", () => {
    it("expects 6614, 6 to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: 6614, risk_rating: 6 });
      }).toThrow("Risk rating value out of bounds");
    });
    it("expects 6614, 0 to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: 6614, risk_rating: 0 });
      }).toThrow("Risk rating value out of bounds");
    });
    it("expects 0, 3 to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: 0, risk_rating: 3 });
      }).toThrow();
    });
  });
  describe("strings are not allowed", () => {
    it(`expects "one", 3 to give an error`, () => {
      expect(() => {
        calculateQuote({ car_value: "one", risk_rating: 3 });
      }).toThrow();
    });
    it(`expects 6000, "three" to give an error`, () => {
      expect(() => {
        calculateQuote({ car_value: 6000, risk_rating: "three" });
      }).toThrow();
    });
  });
  describe("negative values", () => {
    it("expects -6000, 3 to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: -6000, risk_rating: 3 });
      }).toThrow();
    });
    it("expects 6000, -3 to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: 6000, risk_rating: -3 });
      }).toThrow();
    });
  });
  describe("null values", () => {
    it("expects null, 3 to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: null, risk_rating: 3 });
      }).toThrow();
    });
    it("expects 6000, null to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: 6000, risk_rating: null });
      }).toThrow();
    });
  });
  describe("missing inputs", () => {
    it("expects undefined, 3 to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: undefined, risk_rating: 3 });
      }).toThrow();
    });
    it("expects 6000, undefined to give an error", () => {
      expect(() => {
        calculateQuote({ car_value: 6000, risk_rating: undefined });
      }).toThrow();
    });
  });
});
