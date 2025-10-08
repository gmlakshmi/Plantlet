// src/utils/money.js
export const USD_TO_INR = 83.0;

export const fmtINR = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2
});

export function toINR(usdAmount) {
  return usdAmount * USD_TO_INR;
}
