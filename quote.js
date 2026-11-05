function calculateQuote(data) {
  if (data.risk_rating > 5) {
    throw new Error("Risk rating value too high");
  }
  const yearly_premium = Math.floor((data.car_value * data.risk_rating) / 100);
  const monthly_premium = yearly_premium / 12;
  return { monthly_premium: monthly_premium, yearly_premium: yearly_premium };
}

export { calculateQuote };
