import { Bell, User } from 'lucide-react'

export default function Header({ currentPage }) {
  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

  return (
    <header className="bg-wshq-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      {/* Left side - Page title and greeting */}
      <div className="flex items-center gap-4">
        <div>
          <p className="text-sm text-gray-500">{getGreeting()}</p>
          <h2 className="text-2xl font-bold text-wshq-navy">{currentPage}</h2>
        </div>
      </div>

      {/* Right side - Notifications and user menu */}
      <div className="flex items-center gap-4">
        {/* Notification Bell */}
        <button
          className="p-2 hover:bg-wshq-light rounded-lg transition-colors relative"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={20} className="text-wshq-navy" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="text-right hidden sm:block">
            <p className="font-semibold text-wshq-navy">Mitch</p>
            <p className="text-xs text-gray-500">Seller</p>
          </div>
          <button
            className="w-10 h-10 bg-wshq-gold rounded-full flex items-center justify-center hover:bg-opacity-90 transition-all"
            aria-label="User profile"
            title="User profile"
          >
            <User size={20} className="text-wshq-navy" />
          </button>
        </div>
      </div>
    </header>
  )
}
