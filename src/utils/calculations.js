import { FEE_RATES, ROI_THRESHOLDS, SELLTHROUGH_BENCHMARKS, CALCULATION_DEFAULTS } from './constants'

/**
 * Calculate final profit from sale
 * @param {number} salePrice - Sale price in dollars
 * @param {number} purchasePrice - Purchase price in dollars
 * @param {number} shippingCost - Shipping cost in dollars
 * @param {number} feeRate - Fee rate (default 0.28 for ~28% total eBay fees)
 * @returns {number} Profit in dollars
 */
export function calculateProfit(salePrice, purchasePrice = 0, shippingCost = 0, feeRate = FEE_RATES.TOTAL_AVERAGE) {
  const fees = calculateFees(salePrice, feeRate)
  return salePrice - purchasePrice - fees - shippingCost
}

/**
 * Calculate eBay fees from sale price
 * @param {number} salePrice - Sale price in dollars
 * @param {number} feeRate - Fee rate (default 0.28)
 * @returns {number} Total fees in dollars
 */
export function calculateFees(salePrice, feeRate = FEE_RATES.TOTAL_AVERAGE) {
  const feePercentage = salePrice * feeRate
  const fixedFee = FEE_RATES.FINAL_VALUE_FEE_FIXED
  return feePercentage + fixedFee
}

/**
 * Calculate exact eBay fee breakdown
 * @param {number} salePrice - Sale price in dollars
 * @param {number} promotedListingRate - Promoted listing percentage (0.08-0.13)
 * @returns {object} Breakdown of all fees
 */
export function calculateFeeBreakdown(salePrice, promotedListingRate = FEE_RATES.PROMOTED_LISTINGS_DEFAULT) {
  const fvf = salePrice * FEE_RATES.FINAL_VALUE_FEE + FEE_RATES.FINAL_VALUE_FEE_FIXED
  const promoted = salePrice * promotedListingRate
  const total = fvf + promoted

  return {
    fvf: parseFloat(fvf.toFixed(2)),
    promoted: parseFloat(promoted.toFixed(2)),
    total: parseFloat(total.toFixed(2)),
    percentage: parseFloat(((total / salePrice) * 100).toFixed(2)),
  }
}

/**
 * Calculate ROI percentage
 * @param {number} profit - Profit in dollars
 * @param {number} investment - Initial investment in dollars
 * @returns {number} ROI as decimal (0.5 = 50%)
 */
export function calculateROI(profit, investment) {
  if (investment === 0) return 0
  return profit / investment
}

/**
 * Calculate minimum sale price needed to achieve profit goal
 * @param {number} purchasePrice - Purchase price in dollars
 * @param {number} feeRate - Fee rate (default 0.28)
 * @param {number} minProfit - Minimum desired profit in dollars (default 5)
 * @returns {number} Minimum sale price
 */
export function calculateMinPrice(purchasePrice, feeRate = FEE_RATES.TOTAL_AVERAGE, minProfit = CALCULATION_DEFAULTS.MIN_PROFIT) {
  // salePrice = (purchasePrice + minProfit) / (1 - feeRate)
  // Solving for salePrice given that: profit = salePrice - purchasePrice - fees
  // fees = salePrice * feeRate
  const minPrice = (purchasePrice + minProfit) / (1 - feeRate)
  return parseFloat(minPrice.toFixed(2))
}

/**
 * Calculate break-even price (0 profit)
 * @param {number} purchasePrice - Purchase price in dollars
 * @param {number} feeRate - Fee rate (default 0.28)
 * @returns {number} Break-even sale price
 */
export function calculateBreakEvenPrice(purchasePrice, feeRate = FEE_RATES.TOTAL_AVERAGE) {
  return calculateMinPrice(purchasePrice, feeRate, 0)
}

/**
 * Generate price tier recommendations
 * @param {number} estimatedValue - Estimated market value in dollars
 * @returns {object} Price tiers with descriptions
 */
export function generatePriceTiers(estimatedValue) {
  const aggressive = parseFloat((estimatedValue * 0.75).toFixed(2))
  const competitive = parseFloat((estimatedValue * 0.9).toFixed(2))
  const premium = parseFloat((estimatedValue * 1.05).toFixed(2))

  return {
    aggressive: {
      price: aggressive,
      description: 'Quick sale (lower margin)',
      sellSpeed: 'Very fast',
    },
    competitive: {
      price: competitive,
      description: 'Balanced approach',
      sellSpeed: 'Fast',
    },
    premium: {
      price: premium,
      description: 'Maximum profit (slower)',
      sellSpeed: 'Moderate',
    },
  }
}

/**
 * Calculate days to hold cost
 * @param {number} profit - Profit in dollars
 * @param {number} daysHeld - Number of days held
 * @param {number} dailyCost - Daily holding cost in dollars (default 0.10)
 * @returns {number} Adjusted profit after holding costs
 */
export function calculateHoldingCostAdjustedProfit(profit, daysHeld, dailyCost = CALCULATION_DEFAULTS.DEFAULT_HOLDING_COST_PER_DAY) {
  const totalHoldingCost = daysHeld * dailyCost
  return parseFloat((profit - totalHoldingCost).toFixed(2))
}

/**
 * Get Buy/Pass/Maybe verdict for an item
 * @param {number} roi - ROI as decimal (0.5 = 50%)
 * @param {number} estimatedSellDays - Estimated days to sell
 * @param {number} activeListings - Current number of active listings
 * @returns {object} Verdict and reasoning
 */
export function getBuyPassVerdict(roi, estimatedSellDays, activeListings = 0) {
  let verdict = 'MAYBE'
  let reason = ''
  let score = 0

  // ROI scoring (weight: 40%)
  if (roi >= ROI_THRESHOLDS.EXCELLENT) {
    score += 40
    reason += 'Excellent ROI. '
  } else if (roi >= ROI_THRESHOLDS.GOOD) {
    score += 30
    reason += 'Good ROI. '
  } else if (roi >= ROI_THRESHOLDS.FAIR) {
    score += 15
    reason += 'Fair ROI. '
  } else {
    score += 0
    reason += 'Poor ROI. '
  }

  // Sell-through speed (weight: 35%)
  if (estimatedSellDays <= SELLTHROUGH_BENCHMARKS.EXCELLENT) {
    score += 35
    reason += 'Quick sell expected. '
  } else if (estimatedSellDays <= SELLTHROUGH_BENCHMARKS.GOOD) {
    score += 25
    reason += 'Good sell speed. '
  } else if (estimatedSellDays <= SELLTHROUGH_BENCHMARKS.FAIR) {
    score += 12
    reason += 'Moderate sell speed. '
  } else {
    score += 0
    reason += 'Slow sell expected. '
  }

  // Inventory consideration (weight: 25%)
  if (activeListings < 50) {
    score += 25
    reason += 'Good inventory level. '
  } else if (activeListings < 100) {
    score += 15
    reason += 'Moderate inventory. '
  } else {
    score += 0
    reason += 'Inventory concerns. '
  }

  // Final verdict based on score
  if (score >= 75) {
    verdict = 'BUY'
  } else if (score >= 40) {
    verdict = 'MAYBE'
  } else {
    verdict = 'PASS'
  }

  return {
    verdict,
    reason: reason.trim(),
    score: Math.round(score),
    details: {
      roi,
      estimatedSellDays,
      activeListings,
    },
  }
}

/**
 * Calculate turnover rate
 * @param {number} daysSold - Days from listing to sold
 * @returns {number} Items per year if this rate continues
 */
export function calculateTurnoverRate(daysSold) {
  return Math.round(365 / daysSold)
}

/**
 * Calculate margin percentage
 * @param {number} salePrice - Sale price in dollars
 * @param {number} purchasePrice - Purchase price in dollars
 * @returns {number} Margin as percentage (50 = 50%)
 */
export function calculateMarginPercentage(salePrice, purchasePrice) {
  if (salePrice === 0) return 0
  const margin = ((salePrice - purchasePrice) / salePrice) * 100
  return parseFloat(margin.toFixed(2))
}

/**
 * Calculate markup percentage
 * @param {number} salePrice - Sale price in dollars
 * @param {number} purchasePrice - Purchase price in dollars
 * @returns {number} Markup as percentage (100 = 100%)
 */
export function calculateMarkupPercentage(salePrice, purchasePrice) {
  if (purchasePrice === 0) return 0
  const markup = ((salePrice - purchasePrice) / purchasePrice) * 100
  return parseFloat(markup.toFixed(2))
}

/**
 * Calculate profit per day held
 * @param {number} profit - Total profit in dollars
 * @param {number} daysHeld - Number of days held
 * @returns {number} Profit per day
 */
export function calculateProfitPerDay(profit, daysHeld) {
  if (daysHeld === 0) return 0
  return parseFloat((profit / daysHeld).toFixed(2))
}

/**
 * Format currency with proper styling
 * @param {number} amount - Amount in dollars
 * @returns {string} Formatted currency string
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

/**
 * Format percentage with proper styling
 * @param {number} decimal - Decimal percentage (0.5 = 50%)
 * @param {number} decimals - Number of decimal places (default 1)
 * @returns {string} Formatted percentage string
 */
export function formatPercentage(decimal, decimals = 1) {
  return (decimal * 100).toFixed(decimals) + '%'
}

export default {
  calculateProfit,
  calculateFees,
  calculateFeeBreakdown,
  calculateROI,
  calculateMinPrice,
  calculateBreakEvenPrice,
  generatePriceTiers,
  calculateHoldingCostAdjustedProfit,
  getBuyPassVerdict,
  calculateTurnoverRate,
  calculateMarginPercentage,
  calculateMarkupPercentage,
  calculateProfitPerDay,
  formatCurrency,
  formatPercentage,
}
