import { useState, useEffect } from 'react'
import { TrendingUp, Package, AlertCircle, DollarSign, Eye, Plus } from 'lucide-react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import { formatCurrency, formatPercentage } from '../utils/calculations'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalListings: 47,
    avgProfit: 24.50,
    itemsToList: 12,
    revenueThisMonth: 1840.00,
    avgROI: 0.35,
    totalSalesThisMonth: 78,
  })

  const [recentActivity, setRecentActivity] = useState([
    {
      id: 1,
      type: 'sold',
      item: 'Canon AE-1 35mm Camera',
      price: 85.00,
      timestamp: '2 hours ago',
      icon: 'TrendingUp',
    },
    {
      id: 2,
      type: 'listed',
      item: 'Pentax K1000 Film Camera',
      price: 95.00,
      timestamp: '5 hours ago',
      icon: 'Plus',
    },
    {
      id: 3,
      type: 'sold',
      item: 'Nikon FM2n 35mm Camera',
      price: 120.00,
      timestamp: '12 hours ago',
      icon: 'TrendingUp',
    },
    {
      id: 4,
      type: 'listed',
      item: 'Olympus OM-1 35mm Camera',
      price: 75.00,
      timestamp: '1 day ago',
      icon: 'Plus',
    },
  ])

  const StatCard = ({ title, value, subtext, icon: Icon, trend = null }) => (
    <Card className="flex items-start justify-between">
      <div>
        <p className="text-gray-600 text-sm font-medium">{title}</p>
        <p className="text-3xl font-bold text-wshq-navy mt-2">{value}</p>
        {subtext && <p className="text-xs text-gray-500 mt-1">{subtext}</p>}
        {trend && <p className="text-xs text-green-600 font-semibold mt-1">↑ {trend}</p>}
      </div>
      <div className="p-3 bg-wshq-light rounded-lg">
        <Icon size={24} className="text-wshq-gold" />
      </div>
    </Card>
  )

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard
          title="Total Listings"
          value={stats.totalListings}
          subtext="Active on eBay"
          icon={Package}
          trend="5 from last month"
        />
        <StatCard
          title="Avg Profit Per Item"
          value={formatCurrency(stats.avgProfit)}
          subtext="All items"
          icon={DollarSign}
          trend={formatPercentage(stats.avgROI) + ' ROI'}
        />
        <StatCard
          title="Items to List"
          value={stats.itemsToList}
          subtext="In inventory"
          icon={AlertCircle}
          trend="~5 hrs work"
        />
        <StatCard
          title="Revenue This Month"
          value={formatCurrency(stats.revenueThisMonth)}
          subtext={`${stats.totalSalesThisMonth} sales`}
          icon={TrendingUp}
          trend="+18% vs last month"
        />
        <StatCard
          title="Avg ROI"
          value={formatPercentage(stats.avgROI)}
          subtext="Return on investment"
          icon={Eye}
          trend="Above 30% goal"
        />
        <StatCard
          title="Items Sold"
          value={stats.totalSalesThisMonth}
          subtext="This month"
          icon={TrendingUp}
          trend="+12 vs last month"
        />
      </div>

      {/* Recent Activity */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-wshq-navy">Recent Activity</h3>
          <Button variant="ghost" size="sm">
            View All
          </Button>
        </div>

        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center justify-between p-3 bg-wshq-light rounded-lg hover:bg-gray-200 transition-colors"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="p-2 bg-wshq-gold rounded-lg">
                  {activity.icon === 'TrendingUp' && <TrendingUp size={16} className="text-wshq-navy" />}
                  {activity.icon === 'Plus' && <Plus size={16} className="text-wshq-navy" />}
                </div>
                <div>
                  <p className="font-medium text-wshq-navy text-sm">{activity.item}</p>
                  <p className="text-xs text-gray-600">{activity.timestamp}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-semibold text-wshq-navy">{formatCurrency(activity.price)}</p>
                <p className="text-xs text-gray-600 capitalize">{activity.type}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-bold text-wshq-navy mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Button variant="primary" className="w-full">
            Create Listing
          </Button>
          <Button variant="secondary" className="w-full">
            Price Check
          </Button>
          <Button variant="outline" className="w-full">
            Buy Advice
          </Button>
          <Button variant="ghost" className="w-full">
            Calculate Shipping
          </Button>
        </div>
      </Card>

      {/* Tips Section */}
      <Card className="bg-gradient-to-r from-wshq-gold to-yellow-400 text-wshq-navy">
        <div className="flex items-start gap-4">
          <AlertCircle size={24} className="flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold mb-1">Pro Tip</h4>
            <p className="text-sm">
              You're 5 items away from your weekly goal of 15 listings. Keep up the momentum to reach your monthly target!
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
