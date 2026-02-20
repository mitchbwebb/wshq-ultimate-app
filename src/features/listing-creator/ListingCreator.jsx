import { useState } from 'react'
import { Sparkles } from 'lucide-react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import PhotoUploader from './PhotoUploader'
import ListingOutput from './ListingOutput'
import { CONDITIONS, CATEGORIES, BRANDS } from '../../utils/constants'
import { calculateFeeBreakdown, calculateProfit, calculateROI } from '../../utils/calculations'

export default function ListingCreator() {
  const [photos, setPhotos] = useState([])
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    condition: 'good',
    purchasePrice: '',
    category: 'electronics',
    description: '',
  })
  const [listing, setListing] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'purchasePrice' ? parseFloat(value) || '' : value,
    }))
  }

  const generateListing = async () => {
    if (!formData.brand || !formData.model || !formData.purchasePrice) {
      alert('Please fill in Brand, Model, and Purchase Price')
      return
    }

    setLoading(true)

    // Simulate AI analysis with mock data
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Generate mock listing data
    const recommendedPrice = parseFloat((formData.purchasePrice * 2.5).toFixed(2))
    const feeBreakdown = calculateFeeBreakdown(recommendedPrice)
    const shippingEstimate = 8.5
    const profit = calculateProfit(recommendedPrice, formData.purchasePrice, shippingEstimate)
    const roi = calculateROI(profit, formData.purchasePrice)

    const conditionLabel = CONDITIONS.find((c) => c.value === formData.condition)?.label
    const categoryLabel = CATEGORIES.find((c) => c.value === formData.category)?.label

    const mockListing = {
      brand: formData.brand,
      model: formData.model,
      condition: conditionLabel,
      category: categoryLabel,
      purchasePrice: formData.purchasePrice,
      recommendedPrice,
      profit: parseFloat(profit.toFixed(2)),
      roi,
      feeBreakdown,
      photos: photos.length,
      title: `${formData.brand} ${formData.model} - ${conditionLabel} Condition`,
      itemSpecifics: `Brand: ${formData.brand}
Model: ${formData.model}
Condition: ${conditionLabel}
Category: ${categoryLabel}
Type: Camera
Format: 35mm`,
      description: `<h2>${formData.brand} ${formData.model}</h2>
<p>This is a wonderful <strong>${conditionLabel}</strong> ${formData.brand} ${formData.model} in excellent working condition.</p>

<h3>Details:</h3>
<ul>
<li>Brand: ${formData.brand}</li>
<li>Model: ${formData.model}</li>
<li>Condition: ${conditionLabel}</li>
<li>Format: 35mm</li>
<li>Fully Functional: Yes</li>
</ul>

<h3>Shipping:</h3>
<p>Ships within 1 business day via USPS Ground Advantage.</p>

<p style="color: #C8A951;"><strong>Webb Services HQ - Your Trusted Reseller</strong></p>
<p>See our store for more quality items: ebay.com/str/webbserviceshq</p>`,
      seoKeywords: [
        `${formData.brand} ${formData.model}`,
        `${formData.brand} camera`,
        `${conditionLabel} ${formData.brand}`,
        '35mm camera',
        'vintage camera',
        formData.brand,
      ],
    }

    setListing(mockListing)
    setLoading(false)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Form Section */}
        <div className="space-y-6">
          <Card>
            <h2 className="text-2xl font-bold text-wshq-navy mb-6">Create Listing</h2>

            {/* Photos */}
            <div className="mb-6">
              <label className="block font-semibold text-wshq-navy mb-2">
                Photos (Max 12)
              </label>
              <PhotoUploader photos={photos} setPhotos={setPhotos} />
            </div>

            {/* Brand */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Brand *</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleInputChange}
                placeholder="e.g., Canon, Nikon, Sony"
                list="brands-list"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              />
              <datalist id="brands-list">
                {BRANDS.map((brand) => (
                  <option key={brand} value={brand} />
                ))}
              </datalist>
            </div>

            {/* Model */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Model *</label>
              <input
                type="text"
                name="model"
                value={formData.model}
                onChange={handleInputChange}
                placeholder="e.g., AE-1, FM2n"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              />
            </div>

            {/* Condition */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Condition</label>
              <select
                name="condition"
                value={formData.condition}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              >
                {CONDITIONS.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label} - {c.description}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div className="mb-4">
              <label className="block font-semibold text-wshq-navy mb-2">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Purchase Price */}
            <div className="mb-6">
              <label className="block font-semibold text-wshq-navy mb-2">
                Purchase Price (Cost) *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-3 text-gray-500 font-semibold">$</span>
                <input
                  type="number"
                  name="purchasePrice"
                  value={formData.purchasePrice}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-wshq-gold"
                />
              </div>
            </div>

            {/* Generate Button */}
            <Button
              variant="primary"
              size="lg"
              onClick={generateListing}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin h-5 w-5 border-2 border-wshq-navy border-t-transparent rounded-full"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <Sparkles size={20} />
                  Generate Listing
                </>
              )}
            </Button>
          </Card>

          {/* Info Card */}
          <Card className="bg-blue-50">
            <h4 className="font-bold text-blue-900 mb-2">How it Works</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>✓ AI analyzes your item details</li>
              <li>✓ Generates optimized title</li>
              <li>✓ Creates detailed description</li>
              <li>✓ Calculates recommended price</li>
              <li>✓ Shows profit projection</li>
              <li>✓ Copy & paste ready</li>
            </ul>
          </Card>
        </div>

        {/* Output Section */}
        <div className="overflow-y-auto max-h-[calc(100vh-150px)]">
          {listing ? (
            <>
              <ListingOutput listing={listing} />
              <div className="mt-6">
                <Button variant="secondary" size="lg" className="w-full">
                  Save & Continue to Photos
                </Button>
              </div>
            </>
          ) : (
            <Card className="text-center py-12 sticky top-0">
              <Sparkles size={48} className="mx-auto text-wshq-gold mb-4 opacity-50" />
              <p className="text-gray-600 font-medium">
                Fill in the form and click "Generate Listing"
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Your custom eBay listing will appear here
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
