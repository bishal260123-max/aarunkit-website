import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Facebook, Instagram, CheckCircle2 } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { doc, getDoc, addDoc, collection } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { handleFirestoreError, OperationType } from '../lib/firestore-utils';
import SEO from '../components/SEO';

export default function Contact() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    functionalNeed: 'Structural Waterproofing',
    projectIntent: ''
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      setFormData(prev => ({
        ...prev,
        functionalNeed: serviceParam
      }));
      // Optional: Scroll to form
      const element = document.getElementById('inquiry-form');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.search]);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [settings, setSettings] = useState({
    phone1: '+91 75859 87084',
    phone2: '+91 891-8857610',
    email: 'aarunkitenterprise@gmail.com',
    address: 'ISKCON Mandir Road, Salugara, Siliguri, WB 734001',
    facebookUrl: '#',
    instagramUrl: '#',
    googleUrl: '#',
  });

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const docSnap = await getDoc(doc(db, 'settings', 'global'));
        if (docSnap.exists()) {
          const data = docSnap.data();
          setSettings({
            phone1: data.phone1 || '+91 75859 87084',
            phone2: data.phone2 || '+91 891-8857610',
            email: data.email || 'aarunkitenterprise@gmail.com',
            address: data.address || 'ISKCON Mandir Road, Salugara, Siliguri, WB 734001',
            facebookUrl: data.facebookUrl || '#',
            instagramUrl: data.instagramUrl || '#',
            googleUrl: data.googleUrl || '#',
          });
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      // 1. Save to Firestore
      await addDoc(collection(db, 'contactInquiries'), {
        ...formData,
        contactMode: `Email: ${formData.email} | Phone: ${formData.phone}`,
        createdAt: new Date().toISOString(),
        status: 'new'
      });

      // 2. Email Notification (for Hostinger/PHP or Node.js)
      try {
        const response = await fetch('api/inquiry.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            need: formData.functionalNeed,
            message: formData.projectIntent
          })
        });

        if (response.status === 404) {
          // Fallback to Node.js API (AI Studio Preview)
          await fetch('/api/inquiry', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name: formData.fullName,
              email: formData.email,
              phone: formData.phone,
              need: formData.functionalNeed,
              message: formData.projectIntent
            })
          });
        }
      } catch (err) {
        console.warn('Email notification failed/skipped, but data saved.', err);
      }

      setStatus('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        functionalNeed: 'Structural Waterproofing',
        projectIntent: ''
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'contactInquiries');
      setStatus('idle');
    }
  };

  return (
    <main id="contact" className="pt-24 min-h-screen bg-brand-bg">
      <SEO 
        title="Contact Us | Aarunkit Enterprise Technical Support"
        description="Connect with our technical hub in Siliguri. Request a site survey for waterproofing, water treatment (RO/ETP), or industrial fabrication projects."
      />
      {/* Header */}
      <section className="py-20 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <span className="text-brand-accent font-black text-[10px] uppercase tracking-[0.4em] block mb-6">Concierge Support</span>
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter mb-8 leading-none">
            Let's Start a <br />
            <span className="text-brand-accent italic font-serif font-normal">Conversation.</span>
          </h1>
          <p className="text-white/50 max-w-2xl text-lg font-light leading-relaxed">
            Reach out to our technical hub for a detailed site survey or plant design consultation.
          </p>
          {formData.functionalNeed !== 'Structural Waterproofing' && (
            <div className="mt-8 inline-block bg-brand-accent/20 border border-brand-accent/30 px-6 py-3 rounded-sm">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-accent">
                Requesting Survey For: <span className="text-white">{formData.functionalNeed}</span>
              </p>
            </div>
          )}
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Contact Info Cards */}
            <div className="lg:col-span-1 space-y-6">
              <div className="p-10 bg-white border border-brand-border">
                <MapPin className="text-brand-accent mb-8" size={32} />
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted mb-4">Visit Our Hub</h3>
                <p className="text-xl font-bold text-brand-primary leading-tight">
                  {settings.address.split(',').slice(0, 1)},<br />
                  {settings.address.split(',').slice(1).join(',')}
                </p>
              </div>

              <div className="p-10 bg-white border border-brand-border">
                <Phone className="text-brand-accent mb-8" size={32} />
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted mb-4">Direct Wire</h3>
                <div className="space-y-2">
                  <p className="text-xl font-bold text-brand-primary leading-none">{settings.phone1}</p>
                  <p className="text-xl font-bold text-brand-primary leading-none">{settings.phone2}</p>
                </div>
              </div>

              <div className="p-10 bg-brand-primary border border-brand-primary text-white">
                <Mail className="text-brand-accent mb-8" size={32} />
                <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40 mb-4">Digital Inquiries</h3>
                <p className="text-xl font-bold text-brand-accent break-words mb-8">{settings.email}</p>
                
                <div className="flex items-center gap-4 pt-8 border-t border-white/10">
                  <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-brand-accent transition-colors"><Facebook size={20} /></a>
                  <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-brand-accent transition-colors"><Instagram size={20} /></a>
                  <a href={settings.googleUrl} target="_blank" rel="noopener noreferrer" className="p-2 hover:text-brand-accent transition-colors">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div id="inquiry-form" className="lg:col-span-2 bg-white p-12 lg:p-20 border border-brand-border relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-accent/5 flex items-center justify-center">
                <MessageSquare className="text-brand-accent/20" size={48} />
              </div>

              {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-20 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-brand-accent/10 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="text-brand-accent" size={40} />
                  </div>
                  <h3 className="text-3xl font-bold text-brand-primary">Transmission Successful</h3>
                  <p className="text-brand-muted max-w-sm font-medium uppercase text-[10px] tracking-widest">Our technical hub has received your brief. A consultant will reach out via your preferred mode within 24 hours.</p>
                  <button 
                    onClick={() => setStatus('idle')}
                    className="text-[10px] font-black uppercase tracking-[0.3em] border-b-2 border-brand-accent pb-1"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-12">
                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-muted">Full Identity</label>
                      <input 
                        required
                        type="text" 
                        value={formData.fullName}
                        onChange={e => setFormData({...formData, fullName: e.target.value})}
                        className="w-full bg-transparent border-b border-brand-border outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors" 
                        placeholder="Ankit Sha" 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-muted">Enterprise Name</label>
                      <input 
                        type="text" 
                        value={formData.company}
                        onChange={e => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-transparent border-b border-brand-border outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors" 
                        placeholder="Company Name (Optional)" 
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-4">
                      <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-muted">Email Address (Optional)</label>
                      <input 
                        type="email" 
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-transparent border-b border-brand-border outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors" 
                        placeholder="email@example.com (Optional)" 
                      />
                    </div>
                    <div className="space-y-4">
                      <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-muted">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-transparent border-b border-brand-border outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors" 
                        placeholder="+91 00000 00000" 
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-muted">Functional Need</label>
                    <select 
                      required
                      value={formData.functionalNeed}
                      onChange={e => setFormData({...formData, functionalNeed: e.target.value})}
                      className="w-full bg-transparent border-b border-brand-border outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors appearance-none cursor-pointer"
                    >
                      {!['Structural Waterproofing', 'Water Treatment (RO / ETP)', 'Industrial Fabrication (SS/MS)', 'Chemical Grouting', 'Technical Consultancy'].includes(formData.functionalNeed) && (
                        <option value={formData.functionalNeed}>{formData.functionalNeed}</option>
                      )}
                      <option>Structural Waterproofing</option>
                      <option>Water Treatment (RO / ETP)</option>
                      <option>Industrial Fabrication (SS/MS)</option>
                      <option>Chemical Grouting</option>
                      <option>Technical Consultancy</option>
                    </select>
                  </div>


                  <div className="space-y-4">
                    <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-muted">Project Intent</label>
                    <textarea 
                      required
                      rows={2} 
                      value={formData.projectIntent}
                      onChange={e => setFormData({...formData, projectIntent: e.target.value})}
                      className="w-full bg-transparent border-b border-brand-border outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors resize-none" 
                      placeholder="Site Brief / Technical Requirement"
                    ></textarea>
                  </div>

                  <button 
                    disabled={status === 'submitting'}
                    className="w-full bg-brand-primary text-white py-6 font-black text-xs uppercase tracking-[0.4em] hover:bg-brand-accent hover:text-white transition-all shadow-2xl disabled:opacity-50"
                  >
                    {status === 'submitting' ? 'Transmitting...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

      {/* Map Placeholder/Footer Info */}
      <section className="py-24 bg-white border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
           <Clock className="text-brand-accent mx-auto mb-8" size={32} />
           <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-muted mb-4">Availability</h3>
           <p className="text-2xl font-bold text-brand-primary">Monday — Saturday | 10:00 AM — 08:00 PM</p>
           <p className="text-xs text-brand-muted mt-4 uppercase tracking-widest font-medium">Standard Indian Time (IST)</p>
        </div>
      </section>
    </main>
  );
}
