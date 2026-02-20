import { AlertCircle, Zap, Crop, Droplets, Sparkles } from 'lucide-react'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'

export default function PhotoEditor() {
  const features = [
    {
      icon: Droplets,
      title: 'Background Removal',
      description: 'Automatically remove backgrounds with AI',
      status: 'coming-soon',
    },
    {
      icon: Crop,
      title: 'Crop & Resize',
      description: 'Perfect dimensions for eBay listings',
      status: 'coming-soon',
    },
    {
      icon: Sparkles,
      title: 'WSHQ Watermark',
      description: 'Add professional branding to images',
      status: 'coming-soon',
    },
    {
      icon: Zap,
      title: 'Photo Optimization',
      description: 'Compress and optimize for web',
      status: 'coming-soon',
    },
    {
      icon: Droplets,
      title: 'Batch Processing',
      description: 'Edit multiple photos at once',
      status: 'coming-soon',
    },
    {
      icon: Crop,
      title: 'Color Correction',
      description: 'Adjust brightness, contrast, and colors',
      status: 'coming-soon',
    },
  ]

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <Card className="bg-gradient-to-r from-wshq-navy to-wshq-dark text-white mb-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Photo Editor</h1>
            <p className="text-gray-300">Professional photo editing coming soon</p>
          </div>
          <AlertCircle size={48} className="text-wshq-gold opacity-80" />
        </div>
      </Card>

      {/* Coming Soon Message */}
      <Card className="bg-yellow-50 border-2 border-yellow-200 mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-yellow-100 rounded-lg">
            <Sparkles size={28} className="text-yellow-700" />
          </div>
          <div>
            <h3 className="font-bold text-yellow-900">Currently in Development</h3>
            <p className="text-sm text-yellow-800 mt-1">
              The Photo Editor module is being built with advanced AI-powered features to help optimize your product photos for eBay listings.
            </p>
          </div>
        </div>
      </Card>

      {/* Roadmap */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-wshq-navy mb-4">Feature Roadmap</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, idx) => {
            const Icon = feature.icon
            return (
              <Card key={idx} className="hover:shadow-wshq-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <Icon size={32} className="text-wshq-gold" />
                  <Badge variant="warning">Coming Soon</Badge>
                </div>
                <h3 className="font-bold text-wshq-navy mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Current Alternatives */}
      <Card>
        <h3 className="text-lg font-bold text-wshq-navy mb-4">Recommended Tools (in the meantime)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-wshq-light rounded-lg">
            <h4 className="font-semibold text-wshq-navy mb-2">Remove.bg</h4>
            <p className="text-sm text-gray-700 mb-3">Automatic background removal with AI</p>
            <a
              href="https://remove.bg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-wshq-gold font-semibold hover:text-wshq-navy transition-colors"
            >
              Visit remove.bg →
            </a>
          </div>

          <div className="p-4 bg-wshq-light rounded-lg">
            <h4 className="font-semibold text-wshq-navy mb-2">Canva</h4>
            <p className="text-sm text-gray-700 mb-3">Design graphics and edit photos easily</p>
            <a
              href="https://canva.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-wshq-gold font-semibold hover:text-wshq-navy transition-colors"
            >
              Visit Canva →
            </a>
          </div>

          <div className="p-4 bg-wshq-light rounded-lg">
            <h4 className="font-semibold text-wshq-navy mb-2">Pixlr</h4>
            <p className="text-sm text-gray-700 mb-3">Free online photo editor with batch processing</p>
            <a
              href="https://pixlr.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-wshq-gold font-semibold hover:text-wshq-navy transition-colors"
            >
              Visit Pixlr →
            </a>
          </div>

          <div className="p-4 bg-wshq-light rounded-lg">
            <h4 className="font-semibold text-wshq-navy mb-2">ImageMagick</h4>
            <p className="text-sm text-gray-700 mb-3">Batch resize and optimize images</p>
            <a
              href="https://imagemagick.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-wshq-gold font-semibold hover:text-wshq-navy transition-colors"
            >
              Visit ImageMagick →
            </a>
          </div>
        </div>
      </Card>

      {/* Timeline */}
      <Card className="mt-8">
        <h3 className="text-lg font-bold text-wshq-navy mb-6">Development Timeline</h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 bg-wshq-gold rounded-full"></div>
              <div className="w-1 h-12 bg-wshq-gold"></div>
            </div>
            <div>
              <h4 className="font-semibold text-wshq-navy">Phase 1: MVP Features</h4>
              <p className="text-sm text-gray-600">Basic crop, resize, and optimization</p>
              <p className="text-xs text-wshq-gold font-semibold">Q2 2024</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
              <div className="w-1 h-12 bg-gray-300"></div>
            </div>
            <div>
              <h4 className="font-semibold text-wshq-navy">Phase 2: AI Features</h4>
              <p className="text-sm text-gray-600">Background removal and watermark</p>
              <p className="text-xs text-gray-500">Q3 2024</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 bg-gray-400 rounded-full"></div>
            </div>
            <div>
              <h4 className="font-semibold text-wshq-navy">Phase 3: Advanced Tools</h4>
              <p className="text-sm text-gray-600">Batch processing and color correction</p>
              <p className="text-xs text-gray-500">Q4 2024</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Waitlist */}
      <Card className="bg-wshq-gold text-wshq-navy mt-8 text-center">
        <Sparkles size={32} className="mx-auto mb-3" />
        <h3 className="text-lg font-bold mb-2">Be Notified When Ready</h3>
        <p className="text-sm mb-4">Photo Editor launches in Q2 2024</p>
        <p className="text-xs">Follow our eBay store updates for the official launch</p>
      </Card>
    </div>
  )
}
