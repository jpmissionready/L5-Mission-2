describe(`Unit tests for API 3 (Convert "Car Value" and "Risk Rating" to a "Quote")`, () => {
  it.todo("expects 6614, 5 to return 26.5, 330", () => {});
  describe("boundary cases", () => {
    it.todo("expects 6614, 6 to give an error", () => {});
    it.todo("expects 6614, 0 to give an error", () => {});
    it.todo("expects 0, 3 to give an error", () => {});
  });
  describe("strings are not allowed", () => {
    it.todo(`expects "one", 3 to give an error`, () => {});
    it.todo(`expects 6000, "three" to give an error`, () => {});
  });
  describe("negative values", () => {
    it.todo("expects -6000, 3 to give an error", () => {});
    it.todo("expects 6000, -3 to give an error", () => {});
  });
  describe("null values", () => {
    it.todo("expects null, 3 to give an error", () => {});
    it.todo("expects 6000, null to give an error", () => {});
  });
});
