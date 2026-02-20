import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/layout/Sidebar'
import Header from './components/layout/Header'
import Dashboard from './pages/Dashboard'
import ListingCreator from './features/listing-creator/ListingCreator'
import PricingTool from './features/pricing-tool/PricingTool'
import BuyAdvisor from './features/buy-advisor/BuyAdvisor'
import ShippingCalc from './features/shipping-calc/ShippingCalc'
import PhotoEditor from './features/photo-editor/PhotoEditor'

export default function App() {
  const [currentPage, setCurrentPage] = useState('Dashboard')

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  return (
    <div className="flex h-screen bg-wshq-light">
      <Sidebar onPageChange={handlePageChange} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage={currentPage} />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/listing-creator" element={<ListingCreator />} />
            <Route path="/pricing-tool" element={<PricingTool />} />
            <Route path="/buy-advisor" element={<BuyAdvisor />} />
            <Route path="/shipping-calc" element={<ShippingCalc />} />
            <Route path="/photo-editor" element={<PhotoEditor />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
