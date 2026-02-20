import CopyBlock from '../../components/ui/CopyBlock'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { formatCurrency } from '../../utils/calculations'

export default function ListingOutput({ listing }) {
  if (!listing) {
    return (
      <Card className="text-center py-12">
        <p className="text-gray-500">Generate a listing to see output here</p>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card>
        <h3 className="text-lg font-bold text-wshq-navy mb-4">Generated Listing</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-gray-600">Brand</p>
            <p className="font-semibold">{listing.brand}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Model</p>
            <p className="font-semibold">{listing.model}</p>
          </div>
          <div>
            <p className="text-xs text-gray-600">Condition</p>
            <Badge variant="gold">{listing.condition}</Badge>
          </div>
          <div>
            <p className="text-xs text-gray-600">Category</p>
            <p className="font-semibold text-sm">{listing.category}</p>
          </div>
        </div>
      </Card>

      {/* Pricing Info */}
      <Card>
        <h4 className="font-bold text-wshq-navy mb-3">Pricing & Profit</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-3 bg-wshq-light rounded">
            <p className="text-xs text-gray-600">Purchase Price</p>
            <p className="font-bold text-lg">{formatCurrency(listing.purchasePrice)}</p>
          </div>
          <div className="p-3 bg-wshq-light rounded">
            <p className="text-xs text-gray-600">Recommended Price</p>
            <p className="font-bold text-lg text-wshq-gold">{formatCurrency(listing.recommendedPrice)}</p>
          </div>
          <div className="p-3 bg-green-50 rounded">
            <p className="text-xs text-green-700">Estimated Profit</p>
            <p className="font-bold text-lg text-green-700">{formatCurrency(listing.profit)}</p>
          </div>
          <div className="p-3 bg-blue-50 rounded">
            <p className="text-xs text-blue-700">ROI</p>
            <p className="font-bold text-lg text-blue-700">{(listing.roi * 100).toFixed(1)}%</p>
          </div>
        </div>
      </Card>

      {/* Title */}
      <CopyBlock
        title="eBay Listing Title"
        content={listing.title}
        type="text"
      />

      {/* Item Specifics */}
      <CopyBlock
        title="Item Specifics"
        content={listing.itemSpecifics}
        type="text"
      />

      {/* Description */}
      <CopyBlock
        title="Description (HTML)"
        content={listing.description}
        type="html"
      />

      {/* Fee Breakdown */}
      <Card>
        <h4 className="font-bold text-wshq-navy mb-3">eBay Fee Breakdown</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-700">Final Value Fee (12.9% + $0.30):</span>
            <span className="font-semibold">{formatCurrency(listing.feeBreakdown.fvf)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-700">Promoted Listings (10%):</span>
            <span className="font-semibold">{formatCurrency(listing.feeBreakdown.promoted)}</span>
          </div>
          <div className="border-t pt-2 flex justify-between font-bold">
            <span>Total Fees:</span>
            <span className="text-red-600">{formatCurrency(listing.feeBreakdown.total)}</span>
          </div>
          <div className="flex justify-between text-xs text-gray-600">
            <span>Fee Percentage:</span>
            <span>{listing.feeBreakdown.percentage}%</span>
          </div>
        </div>
      </Card>

      {/* SEO Keywords */}
      {listing.seoKeywords && (
        <Card>
          <h4 className="font-bold text-wshq-navy mb-3">Suggested Keywords</h4>
          <div className="flex flex-wrap gap-2">
            {listing.seoKeywords.map((keyword, idx) => (
              <Badge key={idx} variant="default">
                {keyword}
              </Badge>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}
