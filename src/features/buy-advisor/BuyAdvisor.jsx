import { useState, useMemo } from 'react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import { getBuyPassVerdict, calculateROI, formatCurrency, formatPercentage } from '../../utils/calculations'
import { AlertCircle, CheckCircle, XCircle, TrendingUp } from 'lucide-react'

export default function BuyAdvisor() {
  const [itemDescription, setItemDescription] = useState('')
  const [askingPrice, setAskingPrice] = useState('')
  const [estimatedSellPrice, setEstimatedSellPrice] = useState('')
  const [estimatedDaysToSell, setEstimatedDaysToSell] = useState('14')
  const [activeListings, setActiveListings] = useState('47')
  const [result, setResult] = useState(null)

  const analysis = useMemo(() => {
    if (!askingPrice || !estimatedSellPrice) return null

    const asking = parseFloat(askingPrice)
    const sellPrice = parseFloat(estimatedSellPrice)
    const daysToSell = parseInt(estimatedDaysToSell) || 0
    const listings = parseInt(activeListings) || 0

    // Estimate profit (using 28% fee rate and $8.50 shipping average)
    const fees = sellPrice * 0.28
    const shipping = 8.50
    const profit = sellPrice - asking - fees - shipping

    const roi = calculateROI(profit, asking)
    const verdict = getBuyPassVerdict(roi, daysToSell, listings)

    return {
      asking,
      sellPrice,
      daysToSell,
      listings,
      fees,
      shipping,
      profit,
      roi,
      verdict,
    }
  }, [askingPrice, estimatedSellPrice, estimatedDaysToSell, activeListings])

  const getVerdictIcon = (verdict) => {
    switch (verdict) {
      case 'BUY':
        return <CheckCircle size={48} className="text-green-500" />
      case 'PASS':
        return <XCircle size={48} className="text-red-500" />
      case 'MAYBE':
        return <AlertCircle size={48} className="text-yellow-500" />
      default:
        return null
    }
  }

  const getVerdictColor = (verdict) => {
    switch (verdict) {
      case 'BUY':
        return 'buy'
      case 'PASS':
        return 'pass'
      case 'MAYBE':
        return 'maybe'
      default:
        return 'default'
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="space-y-4">
          <Card>
            <h2 className="text-2xl font-bold text-wshq-navy mb-6">Buy Advisor</h2>

            {/* Item Description */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Item Description</label>
              <textarea
                value={itemDescription}
                onChange={(e) => setItemDescription(e.target.value)}
                placeholder="e.g., Vintage Canon AE-1 Camera, excellent condition"
                rows="3"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold resize-none"
              />
            </div>

            {/* Asking Price */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Asking Price (What they want)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500 font-semibold">$</span>
                <input
                  type="number"
                  value={askingPrice}
                  onChange={(e) => setAskingPrice(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
                />
              </div>
            </div>

            {/* Estimated Sell Price */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Estimated Sell Price (What you expect)</label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500 font-semibold">$</span>
                <input
                  type="number"
                  value={estimatedSellPrice}
                  onChange={(e) => setEstimatedSellPrice(e.target.value)}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
                />
              </div>
            </div>

            {/* Days to Sell */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Est. Days to Sell</label>
              <input
                type="number"
                value={estimatedDaysToSell}
                onChange={(e) => setEstimatedDaysToSell(e.target.value)}
                placeholder="14"
                min="1"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              />
            </div>

            {/* Active Listings */}
            <div className="mb-6">
              <label className="block font-semibold text-wshq-navy mb-2">Your Active Listings</label>
              <input
                type="number"
                value={activeListings}
                onChange={(e) => setActiveListings(e.target.value)}
                placeholder="47"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              />
            </div>
          </Card>

          {/* Quick Tips */}
          <Card className="bg-blue-50">
            <h4 className="font-bold text-blue-900 mb-2">Pro Tips</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ Always add 28% to your cost for fees</li>
              <li>✓ Account for shipping costs</li>
              <li>✓ Aim for 30% ROI minimum</li>
              <li>✓ Fast sellers (7-14 days) are best</li>
              <li>✓ More listings = better deal potential</li>
            </ul>
          </Card>
        </div>

        {/* Result Section */}
        <div>
          {analysis ? (
            <div className="space-y-4">
              {/* Main Verdict Card */}
              <Card className={`text-center py-8 ${
                analysis.verdict.verdict === 'BUY' ? 'bg-green-50' :
                analysis.verdict.verdict === 'PASS' ? 'bg-red-50' :
                'bg-yellow-50'
              }`}>
                <div className="flex justify-center mb-4">
                  {getVerdictIcon(analysis.verdict.verdict)}
                </div>

                <Badge
                  variant={getVerdictColor(analysis.verdict.verdict)}
                  className="text-lg px-4 py-2 mb-4"
                >
                  {analysis.verdict.verdict}
                </Badge>

                <h3 className="text-xl font-bold text-wshq-navy mb-2">
                  {analysis.verdict.verdict === 'BUY'
                    ? 'Great Deal!'
                    : analysis.verdict.verdict === 'PASS'
                    ? 'Pass on This'
                    : 'Consider Carefully'}
                </h3>

                <p className="text-gray-700 max-w-md mx-auto">{analysis.verdict.reason}</p>
              </Card>

              {/* Metrics Cards */}
              <Card>
                <h3 className="font-bold text-wshq-navy mb-4">Profit Analysis</h3>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="p-4 bg-wshq-light rounded-lg">
                    <p className="text-xs text-gray-600">Asking Price</p>
                    <p className="text-2xl font-bold">{formatCurrency(analysis.asking)}</p>
                  </div>

                  <div className="p-4 bg-wshq-light rounded-lg">
                    <p className="text-xs text-gray-600">Sell Price</p>
                    <p className="text-2xl font-bold text-wshq-gold">{formatCurrency(analysis.sellPrice)}</p>
                  </div>

                  <div className={`p-4 rounded-lg ${analysis.profit >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                    <p className="text-xs text-gray-600">Profit</p>
                    <p className={`text-2xl font-bold ${analysis.profit >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                      {formatCurrency(analysis.profit)}
                    </p>
                  </div>

                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-xs text-gray-600">ROI</p>
                    <p className="text-2xl font-bold text-blue-700">{formatPercentage(analysis.roi)}</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-2 border-t">
                    <span className="text-gray-700">Estimated eBay Fees (28%):</span>
                    <span className="font-semibold text-red-600">-{formatCurrency(analysis.fees)}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-700">Estimated Shipping:</span>
                    <span className="font-semibold text-red-600">-{formatCurrency(analysis.shipping)}</span>
                  </div>
                </div>
              </Card>

              {/* Decision Factors */}
              <Card>
                <h3 className="font-bold text-wshq-navy mb-4">Decision Factors</h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <TrendingUp
                      size={20}
                      className={analysis.roi >= 0.3 ? 'text-green-600' : 'text-orange-600'}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-700">ROI Target (30%)</p>
                      <p className="text-xs text-gray-600">
                        Your ROI: {formatPercentage(analysis.roi)}{' '}
                        {analysis.roi >= 0.3 ? '✓ Good' : '⚠ Below target'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <TrendingUp
                      size={20}
                      className={analysis.daysToSell <= 14 ? 'text-green-600' : analysis.daysToSell <= 30 ? 'text-yellow-600' : 'text-red-600'}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-700">Sell Speed (7-14 days ideal)</p>
                      <p className="text-xs text-gray-600">
                        Est. {analysis.daysToSell} days{' '}
                        {analysis.daysToSell <= 14 ? '✓ Fast' : analysis.daysToSell <= 30 ? '○ Moderate' : '⚠ Slow'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <TrendingUp
                      size={20}
                      className={analysis.listings < 50 ? 'text-green-600' : 'text-orange-600'}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-700">Inventory Level</p>
                      <p className="text-xs text-gray-600">
                        {analysis.listings} listings{' '}
                        {analysis.listings < 50 ? '✓ Good' : '⚠ Getting full'}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Score Card */}
              <Card className="bg-gradient-to-r from-wshq-gold to-yellow-400">
                <div className="text-center">
                  <p className="text-wshq-navy text-sm font-semibold">Overall Score</p>
                  <p className="text-4xl font-bold text-wshq-navy">{analysis.verdict.score}/100</p>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <div className="text-center">
                <AlertCircle size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 font-medium">Fill in the left form</p>
                <p className="text-sm text-gray-500">to get your buy verdict</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
