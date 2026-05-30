import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import WorkDetailsPage from './pages/WorkDetailsPage'
import ContactPage from './pages/ContactPage'

function App() {
  return (
    <BrowserRouter>
      {/* Navbar is rendered outside Routes so it appears on every page */}
      <Navbar />
      {/* pt-16 offsets the fixed 64px (h-16) navbar so content is not hidden beneath it */}
      <div className="flex flex-col min-h-screen pt-16">
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/work-details" element={<WorkDetailsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        {/* Footer appears on all pages */}
        <Footer />
      </div>
      {/* WhatsApp floating button visible on all pages */}
      <WhatsAppButton />
    </BrowserRouter>
  )
}

export default App
