// Simple currency helper to convert USD amounts to PKR and format them.
const DEFAULT_RATE = 300 // 1 USD = 300 PKR (adjust as needed)

let rate = DEFAULT_RATE

export function setExchangeRate(newRate) {
  rate = Number(newRate) || rate
}

export function usdToPkr(usd) {
  const n = Number(usd) || 0
  return n * rate
}

export function formatPKRFromUsd(usd) {
  const pkr = usdToPkr(usd)
  try {
    return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR' }).format(pkr)
  } catch {
    return `PKR ${pkr.toFixed(0)}`
  }
}

export default { setExchangeRate, usdToPkr, formatPKRFromUsd }
