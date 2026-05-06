/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Analytics from './components/Analytics';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Brochures from './pages/Brochures';
import AdminDashboard from './components/AdminDashboard';
import { AuthProvider } from './lib/AuthContext';
import { useState } from 'react';
import { MessageSquare } from 'lucide-react';

export default function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  return (
    <AuthProvider>
      <Router>
        <Analytics />
        <div className="flex flex-col selection:bg-brand-text selection:text-brand-bg relative min-h-screen">
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/services" element={<Services />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/brochures" element={<Brochures />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<AdminDashboard onClose={() => window.history.back()} />} />
            </Routes>
          </main>

          {showAdmin && (
            <div className="fixed inset-0 z-[100] bg-white overflow-y-auto">
              <button 
                onClick={() => setShowAdmin(false)}
                className="fixed top-4 right-4 z-[110] bg-brand-primary text-white p-2 rounded-full"
              >
                Close Admin
              </button>
              <AdminDashboard onClose={() => setShowAdmin(false)} />
            </div>
          )}

          <Footer />

          {/* Floating WhatsApp Button */}
          <a
            href="https://wa.me/917585987084?text=Hello, I have a technical requirement for a structural project."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center group"
            title="Chat with our experts"
          >
            <MessageSquare size={24} />
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 whitespace-nowrap text-[10px] font-black uppercase tracking-widest">
              Consult an Expert
            </span>
          </a>

          {/* Hidden Admin Entry */}
          <button 
            onClick={() => setShowAdmin(true)}
            className="fixed bottom-4 left-4 w-8 h-8 opacity-0 hover:opacity-10 cursor-default z-50 overflow-hidden"
          >
            admin
          </button>
        </div>
      </Router>
    </AuthProvider>
  );
}

