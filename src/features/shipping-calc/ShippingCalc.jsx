import { useState, useMemo } from 'react'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { SHIPPING_SERVICES, BOX_SIZES, SHIPPING_DEFAULTS } from '../../utils/constants'
import { formatCurrency } from '../../utils/calculations'
import { Truck, AlertCircle, CheckCircle } from 'lucide-react'

export default function ShippingCalc() {
  const [length, setLength] = useState('')
  const [width, setWidth] = useState('')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [destZip, setDestZip] = useState(SHIPPING_DEFAULTS.DEFAULT_ZIP)

  // Mock shipping rates
  const shippingRates = {
    usps: {
      ga: { base: 8.5, perPound: 0.5 },
      priority: { base: 14.0, perPound: 0.5 },
      express: { base: 35.0, perPound: 0.3 },
      flatRate: { base: 17.0, perPound: 0 },
    },
    ups: {
      ground: { base: 12.0, perPound: 0.6 },
      '3day': { base: 28.0, perPound: 0.5 },
      second: { base: 42.0, perPound: 0.4 },
      next: { base: 65.0, perPound: 0.3 },
    },
    fedex: {
      ground: { base: 13.5, perPound: 0.6 },
      home: { base: 14.5, perPound: 0.6 },
      '2day': { base: 45.0, perPound: 0.5 },
      express: { base: 72.0, perPound: 0.3 },
    },
  }

  const dimensions = useMemo(() => {
    if (!length || !width || !height) return null
    return {
      length: parseFloat(length),
      width: parseFloat(width),
      height: parseFloat(height),
    }
  }, [length, width, height])

  const estimatedBoxSize = useMemo(() => {
    if (!dimensions) return null
    const volume = dimensions.length * dimensions.width * dimensions.height
    return BOX_SIZES.find((box) => {
      const [l, w, h] = box.dimensions.split('x').map(Number)
      return l * w * h >= volume
    }) || BOX_SIZES[BOX_SIZES.length - 1]
  }, [dimensions])

  const shippingOptions = useMemo(() => {
    if (!weight || !estimatedBoxSize) return []

    const weightLbs = parseFloat(weight)
    const options = []

    // USPS
    SHIPPING_SERVICES[0].services.forEach((service) => {
      const key = service.id
      const rate = shippingRates.usps[key]
      if (rate) {
        options.push({
          carrier: 'USPS',
          service: service.name,
          deliveryDays: service.deliveryDays,
          cost: (rate.base + weightLbs * rate.perPound).toFixed(2),
          icon: 'mail',
          recommended: key === 'ga',
        })
      }
    })

    // UPS
    SHIPPING_SERVICES[1].services.forEach((service) => {
      const key = service.id
      const rate = shippingRates.ups[key]
      if (rate) {
        options.push({
          carrier: 'UPS',
          service: service.name,
          deliveryDays: service.deliveryDays,
          cost: (rate.base + weightLbs * rate.perPound).toFixed(2),
          icon: 'package',
          recommended: false,
        })
      }
    })

    // FedEx
    SHIPPING_SERVICES[2].services.forEach((service) => {
      const key = service.id
      const rate = shippingRates.fedex[key]
      if (rate) {
        options.push({
          carrier: 'FedEx',
          service: service.name,
          deliveryDays: service.deliveryDays,
          cost: (rate.base + weightLbs * rate.perPound).toFixed(2),
          icon: 'truck',
          recommended: false,
        })
      }
    })

    return options.sort((a, b) => parseFloat(a.cost) - parseFloat(b.cost))
  }, [weight, estimatedBoxSize])

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Input Section */}
        <Card className="lg:col-span-1">
          <h2 className="text-2xl font-bold text-wshq-navy mb-6">Shipping Calculator</h2>

          <div className="mb-4">
            <label className="block font-semibold text-wshq-navy mb-2">Package Dimensions (inches)</label>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-xs text-gray-600 block mb-1">Length</label>
                <input
                  type="number"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  placeholder="L"
                  step="0.1"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 block mb-1">Width</label>
                <input
                  type="number"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  placeholder="W"
                  step="0.1"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 block mb-1">Height</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="H"
                  step="0.1"
                  min="0"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold text-sm"
                />
              </div>
            </div>
          </div>

          {/* Weight */}
          <div className="mb-4">
            <label className="block font-semibold text-wshq-navy mb-2">Weight (lbs)</label>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="0.0"
              step="0.1"
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
            />
          </div>

          {/* Destination ZIP */}
          <div className="mb-6">
            <label className="block font-semibold text-wshq-navy mb-2">Destination ZIP</label>
            <input
              type="text"
              value={destZip}
              onChange={(e) => setDestZip(e.target.value)}
              placeholder="85004"
              maxLength="5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
            />
          </div>

          {/* Estimated Box Size */}
          {estimatedBoxSize && (
            <Card className="bg-wshq-light">
              <h4 className="font-bold text-wshq-navy mb-2">Est. Box Size</h4>
              <p className="text-lg font-semibold text-wshq-gold mb-1">{estimatedBoxSize.size}</p>
              <p className="text-xs text-gray-600 mb-2">{estimatedBoxSize.dimensions}</p>
              <div className="pt-2 border-t border-gray-300">
                <p className="text-xs text-gray-600">Estimate Cost:</p>
                <p className="text-lg font-bold text-wshq-navy">{formatCurrency(estimatedBoxSize.priceEst)}</p>
              </div>
            </Card>
          )}
        </Card>

        {/* Results Section */}
        <div className="lg:col-span-2 space-y-4">
          {/* Shipping Options */}
          {shippingOptions.length > 0 ? (
            <>
              <h3 className="text-lg font-bold text-wshq-navy">Shipping Options</h3>

              {/* Recommended */}
              {shippingOptions.filter((o) => o.recommended).map((option, idx) => (
                <Card key={idx} className="border-2 border-wshq-gold bg-yellow-50">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="gold">Recommended</Badge>
                        <span className="text-xs font-semibold text-gray-600">{option.deliveryDays} days</span>
                      </div>
                      <h4 className="font-bold text-wshq-navy">{option.carrier} - {option.service}</h4>
                      <p className="text-sm text-gray-600 mt-1">Best value for most shipments</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-wshq-gold">{formatCurrency(option.cost)}</p>
                      <p className="text-xs text-gray-600 mt-1">per item</p>
                    </div>
                  </div>
                </Card>
              ))}

              {/* Other Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {shippingOptions
                  .filter((o) => !o.recommended)
                  .slice(0, 6)
                  .map((option, idx) => (
                    <Card key={idx} className="hover:shadow-wshq-lg transition-shadow">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h5 className="font-bold text-wshq-navy text-sm">{option.carrier}</h5>
                          <p className="text-xs text-gray-600">{option.service}</p>
                        </div>
                        <span className="text-xs font-semibold text-gray-600">{option.deliveryDays}d</span>
                      </div>
                      <p className="text-2xl font-bold text-wshq-navy">{formatCurrency(option.cost)}</p>
                    </Card>
                  ))}
              </div>
            </>
          ) : (
            <Card className="py-12 text-center">
              <AlertCircle size={48} className="mx-auto text-gray-300 mb-4" />
              <p className="text-gray-600 font-medium">Enter dimensions and weight</p>
              <p className="text-sm text-gray-500">to calculate shipping costs</p>
            </Card>
          )}

          {/* Shipping Tips */}
          <Card className="bg-blue-50">
            <h4 className="font-bold text-blue-900 mb-3">Shipping Best Practices</h4>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>✓ Always weigh items before shipping to be accurate</li>
              <li>✓ USPS Ground Advantage is cheapest option (1-8 days)</li>
              <li>✓ Factor shipping cost into your listing price</li>
              <li>✓ Allow 1 day handling time for processing</li>
              <li>✓ Use flat-rate boxes for heavier items (USPS)</li>
              <li>✓ For lightweight items, offer free shipping</li>
            </ul>
          </Card>

          {/* Handling Time */}
          <Card>
            <div className="flex items-center gap-3">
              <CheckCircle size={20} className="text-green-600 flex-shrink-0" />
              <div>
                <p className="text-sm text-gray-600">Recommended Handling Time</p>
                <p className="font-bold text-wshq-navy">{SHIPPING_DEFAULTS.HANDLING_TIME_DAYS} day(s)</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
