export function toFixedNoRounding(num, fixed = 2) {
  let re = new RegExp('^-?\\d+(?:.\\d{0,' + (fixed || -1) + '})?');
  return parseFloat(num.toString().match(re)[0]);
}
export function toFixed(num, fixed = 5) {
  let number = Number.parseFloat(num);
  return Number.parseFloat(number.toFixed(fixed));
}
export function toFixedHighPrecision(num, fixed = 6) {
  return toFixed(num, fixed);
}
