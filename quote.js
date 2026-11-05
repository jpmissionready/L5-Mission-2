function calculateQuote(data) {
  if (data.risk_rating > 5 || data.risk_rating < 1) {
    throw new Error("Risk rating value out of bounds");
  }
  if (data.car_value < 1) {
    throw new Error("Car value out of bounds");
  }
  if (
    typeof data.car_value !== "number" ||
    typeof data.risk_rating !== "number"
  ) {
    throw new Error("Invalid type");
  }
  const yearly_premium = Math.floor((data.car_value * data.risk_rating) / 100);
  const monthly_premium = yearly_premium / 12;
  return { monthly_premium: monthly_premium, yearly_premium: yearly_premium };
}

export { calculateQuote };
