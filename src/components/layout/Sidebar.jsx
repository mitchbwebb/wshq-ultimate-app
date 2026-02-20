import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  FileText,
  DollarSign,
  TrendingUp,
  Box,
  Image,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react'
import { NAV_ITEMS, BRAND } from '../../utils/constants'

export default function Sidebar({ onPageChange }) {
  const [isOpen, setIsOpen] = useState(true)
  const location = useLocation()

  const iconMap = {
    LayoutDashboard,
    FileText,
    DollarSign,
    TrendingUp,
    Box,
    Image,
  }

  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-wshq-gold text-wshq-navy rounded-lg"
        aria-label="Toggle sidebar"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 h-screen w-64 bg-wshq-navy text-wshq-white overflow-y-auto transition-all duration-300 z-40 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Logo/Brand Section */}
        <div className="p-6 border-b border-wshq-gold border-opacity-20">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-wshq-gold rounded-lg flex items-center justify-center">
              <span className="text-wshq-navy font-bold text-lg">WS</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-wshq-gold">WSHQ</h1>
              <p className="text-xs text-gray-300">Ultimate App</p>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-3">{BRAND.FULL_NAME}</p>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          <ul className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const IconComponent = iconMap[item.icon]
              const active = isActive(item.path)

              return (
                <li key={item.id}>
                  <Link
                    to={item.path}
                    onClick={() => {
                      onPageChange(item.label)
                      setIsOpen(false)
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      active
                        ? 'bg-wshq-gold text-wshq-navy font-semibold'
                        : 'text-gray-300 hover:bg-wshq-navy hover:bg-opacity-50'
                    }`}
                  >
                    {IconComponent && <IconComponent size={20} />}
                    <span className="flex-1">{item.label}</span>
                    {active && <ChevronRight size={18} />}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-wshq-gold border-opacity-20">
          <a
            href={`mailto:${BRAND.CONTACT_EMAIL}`}
            className="text-xs text-gray-400 hover:text-wshq-gold transition-colors block truncate"
            title={BRAND.CONTACT_EMAIL}
          >
            {BRAND.CONTACT_EMAIL}
          </a>
          <p className="text-xs text-gray-500 mt-2">v1.0.0 | WSHQ</p>
        </div>
      </aside>

      {/* Spacer for fixed sidebar on desktop */}
      <div className="hidden lg:block w-64"></div>
    </>
  )
}
