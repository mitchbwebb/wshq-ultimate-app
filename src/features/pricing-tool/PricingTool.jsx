import { useState, useMemo } from 'react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import {
  calculateProfit,
  calculateROI,
  generatePriceTiers,
  calculateFeeBreakdown,
  formatCurrency,
  formatPercentage,
} from '../../utils/calculations'
import { FEE_RATES } from '../../utils/constants'
import { TrendingUp, TrendingDown } from 'lucide-react'

export default function PricingTool() {
  const [itemName, setItemName] = useState('')
  const [purchasePrice, setPurchasePrice] = useState('')
  const [salePrice, setSalePrice] = useState('')
  const [shippingCost, setShippingCost] = useState('8.50')
  const [showBreakdown, setShowBreakdown] = useState(false)

  const calculations = useMemo(() => {
    if (!purchasePrice || !salePrice) return null

    const purchase = parseFloat(purchasePrice)
    const sale = parseFloat(salePrice)
    const shipping = parseFloat(shippingCost) || 0

    const feeBreakdown = calculateFeeBreakdown(sale)
    const profit = calculateProfit(sale, purchase, shipping)
    const roi = calculateROI(profit, purchase)
    const priceTiers = generatePriceTiers(sale)

    return {
      profit,
      roi,
      feeBreakdown,
      priceTiers,
      sale,
      purchase,
      shipping,
    }
  }, [purchasePrice, salePrice, shippingCost])

  const handleQuickPriceTier = (price) => {
    setSalePrice(price.toFixed(2))
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <Card className="lg:col-span-1">
          <h2 className="text-2xl font-bold text-wshq-navy mb-6">Pricing Tool</h2>

          {/* Item Name */}
          <div className="mb-4">
            <label className="block font-semibold text-wshq-navy mb-2">Item Description</label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g., Canon AE-1 Camera"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
            />
          </div>

          {/* Purchase Price */}
          <div className="mb-4">
            <label className="block font-semibold text-wshq-navy mb-2">Your Cost</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-500 font-semibold">$</span>
              <input
                type="number"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              />
            </div>
          </div>

          {/* Sale Price */}
          <div className="mb-4">
            <label className="block font-semibold text-wshq-navy mb-2">Sale Price</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-500 font-semibold">$</span>
              <input
                type="number"
                value={salePrice}
                onChange={(e) => setSalePrice(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              />
            </div>
          </div>

          {/* Shipping Cost */}
          <div className="mb-6">
            <label className="block font-semibold text-wshq-navy mb-2">Estimated Shipping</label>
            <div className="relative">
              <span className="absolute left-4 top-3 text-gray-500 font-semibold">$</span>
              <input
                type="number"
                value={shippingCost}
                onChange={(e) => setShippingCost(e.target.value)}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              />
            </div>
          </div>

          <Button variant="primary" size="lg" className="w-full" onClick={() => setShowBreakdown(!showBreakdown)}>
            {showBreakdown ? 'Hide Details' : 'Show Fee Breakdown'}
          </Button>
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-2 space-y-4">
          {/* Main Metrics */}
          <Card>
            <h3 className="font-bold text-wshq-navy mb-4">Profit Analysis</h3>

            {calculations ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-wshq-light rounded-lg text-center">
                  <p className="text-xs text-gray-600">Sale Price</p>
                  <p className="text-2xl font-bold text-wshq-navy">{formatCurrency(calculations.sale)}</p>
                </div>

                <div
                  className={`p-4 rounded-lg text-center ${
                    calculations.profit >= 0 ? 'bg-green-50' : 'bg-red-50'
                  }`}
                >
                  <p className="text-xs text-gray-600">Profit</p>
                  <p
                    className={`text-2xl font-bold ${
                      calculations.profit >= 0 ? 'text-green-700' : 'text-red-700'
                    }`}
                  >
                    {formatCurrency(calculations.profit)}
                  </p>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <p className="text-xs text-gray-600">ROI</p>
                  <p className="text-2xl font-bold text-blue-700">{formatPercentage(calculations.roi)}</p>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg text-center">
                  <p className="text-xs text-gray-600">Fees</p>
                  <p className="text-2xl font-bold text-orange-700">
                    {formatCurrency(calculations.feeBreakdown.total)}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-center text-gray-500 py-8">Enter prices to see results</p>
            )}
          </Card>

          {/* Price Tiers */}
          {calculations && (
            <Card>
              <h3 className="font-bold text-wshq-navy mb-4">Price Tier Recommendations</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.entries(calculations.priceTiers).map(([tier, data]) => (
                  <div
                    key={tier}
                    className="p-4 border-2 border-gray-200 rounded-lg hover:border-wshq-gold transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-wshq-navy capitalize">{tier}</h4>
                      <Badge variant={tier === 'aggressive' ? 'default' : tier === 'premium' ? 'gold' : 'navy'}>
                        {data.sellSpeed}
                      </Badge>
                    </div>

                    <p className="text-3xl font-bold text-wshq-gold mb-2">{formatCurrency(data.price)}</p>
                    <p className="text-sm text-gray-600 mb-3">{data.description}</p>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-sm"
                      onClick={() => handleQuickPriceTier(data.price)}
                    >
                      Use This Price
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Fee Breakdown */}
          {showBreakdown && calculations && (
            <Card className="bg-gray-50">
              <h3 className="font-bold text-wshq-navy mb-4">Fee Breakdown</h3>

              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">Sale Price:</span>
                  <span className="font-semibold">{formatCurrency(calculations.sale)}</span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">- Your Cost:</span>
                  <span className="font-semibold">{formatCurrency(calculations.purchase)}</span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">- Shipping Cost:</span>
                  <span className="font-semibold">{formatCurrency(calculations.shipping)}</span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">- Final Value Fee (12.9% + $0.30):</span>
                  <span className="font-semibold">{formatCurrency(calculations.feeBreakdown.fvf)}</span>
                </div>

                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">- Promoted Listings (10%):</span>
                  <span className="font-semibold">{formatCurrency(calculations.feeBreakdown.promoted)}</span>
                </div>

                <div className="flex justify-between py-3 bg-wshq-light px-3 rounded font-bold text-lg">
                  <span>= Net Profit:</span>
                  <span className={calculations.profit >= 0 ? 'text-green-700' : 'text-red-700'}>
                    {formatCurrency(calculations.profit)}
                  </span>
                </div>
              </div>
            </Card>
          )}

          {/* Metric Indicators */}
          {calculations && (
            <Card>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  {calculations.profit >= 0 ? (
                    <TrendingUp className="text-green-600 flex-shrink-0 mt-1" size={20} />
                  ) : (
                    <TrendingDown className="text-red-600 flex-shrink-0 mt-1" size={20} />
                  )}
                  <div>
                    <p className="text-xs text-gray-600">Profit Status</p>
                    <p className="font-semibold text-wshq-navy">
                      {calculations.profit >= 0 ? 'Profitable' : 'Loss'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <TrendingUp className={`${calculations.roi >= 0.3 ? 'text-green-600' : 'text-orange-600'} flex-shrink-0 mt-1`} size={20} />
                  <div>
                    <p className="text-xs text-gray-600">ROI Status</p>
                    <p className="font-semibold text-wshq-navy">
                      {calculations.roi >= 0.5 ? 'Excellent' : calculations.roi >= 0.3 ? 'Good' : 'Fair'}
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
