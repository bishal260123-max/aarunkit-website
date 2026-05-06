import { motion } from 'motion/react';
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { doc, getDoc, collection, addDoc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function ContactSection() {
  const location = useLocation();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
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
    }
  }, [location.search]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const [settings, setSettings] = useState({
    phone1: '+91 75859 87084',
    phone2: '+91 891-8857610',
    email: 'aarunkitenterprise@gmail.com',
    address: 'ISKCON Mandir Road, Salugara, Siliguri',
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
            address: data.address || 'ISKCON Mandir Road, Salugara, Siliguri',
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
    setIsSubmitting(true);
    setStatus(null);

    try {
      // 1. Save to Firestore (Database storage - Free)
      const docRef = await addDoc(collection(db, 'contactInquiries'), {
        ...formData,
        contactMode: `Email: ${formData.email} | Phone: ${formData.phone}`,
        createdAt: new Date().toISOString(),
        status: 'new',
        notificationStatus: 'pending'
      });

      // 2. Send Email Notification via our internal API
      interface EmailResult {
        success: boolean;
        message?: string;
        details?: string;
        error?: string;
        missingSecrets?: string[];
        sentTo?: string;
      }

      let emailResult: EmailResult | null = null;
      try {
        // Fallback to the Node.js API (AI Studio Preview)
        const nodeResponse = await fetch('/api/inquiry', {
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
        
        emailResult = await nodeResponse.json();
        
        if (nodeResponse.ok && emailResult?.success) {
          await updateDoc(docRef, { 
            notificationStatus: 'sent',
            notificationSentTo: emailResult.sentTo,
            notificationMessageId: (emailResult as any).messageId
          });
        } else {
          const errMsg = emailResult?.details || emailResult?.error || 'Email notification failed';
          await updateDoc(docRef, { 
            notificationStatus: 'failed',
            notificationError: errMsg
          });
          throw new Error(errMsg);
        }

        if (emailResult?.missingSecrets) {
          await updateDoc(docRef, { 
            notificationStatus: 'missing_config',
            notificationError: `Missing: ${emailResult.missingSecrets.join(', ')}`
          });
          setStatus({ 
            type: 'error', 
            message: `Inquiry saved, but Email NOT sent. Missing Secrets: ${emailResult.missingSecrets.join(', ')}. Please add them in the AI Studio side panel and RESTART THE SERVER.` 
          });
          setIsSubmitting(false);
          return;
        }
      } catch (err: unknown) {
        const error = err as Error;
        console.warn('Email notification failed, but data was saved locally.', error);
        
        // Ensure we mark it as failed in DB if not already done
        try {
          await updateDoc(docRef, { 
            notificationStatus: 'failed',
            notificationError: error.message
          });
        } catch (dbErr) {
          console.error('Could not update notification status in DB', dbErr);
        }

        setStatus({ 
          type: 'error', 
          message: `Inquiry saved to database, but Email notification failed: ${error.message}. The administrator can resend it from the dashboard.` 
        });
        setIsSubmitting(false);
        return;
      }

      setStatus({ 
        type: 'success', 
        message: `Your inquiry has been successfully transmitted and sent to ${emailResult?.sentTo || 'the administrator'}. Please check your inbox and spam folder.` 
      });
      setFormData({ fullName: '', email: '', phone: '', functionalNeed: 'Structural Waterproofing', projectIntent: '' });
    } catch (err) {
      console.error('Submission error:', err);
      setStatus({ 
        type: 'error', 
        message: 'There was an issue processing your request. Please contact us directly via phone or email.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 bg-brand-primary text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-32 items-start">
          <div>
            <span className="text-brand-accent font-extrabold text-[10px] uppercase tracking-[0.4em] block mb-6">Concierge Support</span>
            <h2 className="text-6xl lg:text-8xl font-bold tracking-tighter mb-12 leading-[0.85]">
              Let's craft <br />
              your <span className="text-brand-accent italic font-serif font-normal">legacy.</span>
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-12 mt-20">
              <div className="space-y-4">
                <span className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60 block">Management</span>
                <p className="text-2xl font-bold font-serif italic">Ankit Sha</p>
                <p className="text-sm text-white/40 uppercase tracking-widest font-bold">Director</p>
              </div>
              <div className="space-y-4">
                <span className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60 block">Direct Wire</span>
                <p className="text-xl font-bold">{settings.phone1}</p>
                <p className="text-xl font-bold">{settings.phone2}</p>
              </div>
              <div className="sm:col-span-2 space-y-4 pt-8 border-t border-white/5">
                <span className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60 block">Global HQ</span>
                <p className="text-xl opacity-70">{settings.address}</p>
                <p className="text-xl font-bold text-brand-accent">{settings.email}</p>
              </div>
            </div>
          </div>

          <div className="bg-brand-secondary/30 p-12 border border-white/5 backdrop-blur-sm relative">
            <div className="absolute -top-6 -right-6 w-12 h-12 border-t border-right border-brand-accent/30 pointer-events-none"></div>
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60">Full Identity</label>
                  <input 
                    type="text" 
                    required
                    value={formData.fullName}
                    onChange={e => setFormData({...formData, fullName: e.target.value})}
                    className="w-full bg-transparent border-b border-white/20 outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors" 
                    placeholder="Your Name" 
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60">Email Contact (Optional)</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-transparent border-b border-white/20 outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors" 
                    placeholder="email@example.com (Optional)" 
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-transparent border-b border-white/20 outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors" 
                    placeholder="+91 00000 00000" 
                  />
                </div>
                <div className="space-y-4">
                  <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60">Functional Need</label>
                  <select 
                    value={formData.functionalNeed}
                    onChange={e => setFormData({...formData, functionalNeed: e.target.value})}
                    className="w-full bg-transparent border-b border-white/20 outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors appearance-none cursor-pointer"
                  >
                    {!['Structural Waterproofing', 'Water Treatment (RO / ETP)', 'Industrial Fabrication (SS/MS)', 'Chemical Grouting', 'Technical Consultancy'].includes(formData.functionalNeed) && (
                      <option value={formData.functionalNeed} className="bg-brand-primary">{formData.functionalNeed}</option>
                    )}
                    <option value="Structural Waterproofing" className="bg-brand-primary">Structural Waterproofing</option>
                    <option value="Water Treatment (RO / ETP)" className="bg-brand-primary">Water Treatment (RO / ETP)</option>
                    <option value="Industrial Fabrication (SS/MS)" className="bg-brand-primary">Industrial Fabrication (SS/MS)</option>
                    <option value="Chemical Grouting" className="bg-brand-primary">Chemical Grouting</option>
                    <option value="Technical Consultancy" className="bg-brand-primary">Technical Consultancy</option>
                  </select>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-[9px] font-black tracking-[0.3em] uppercase text-brand-accent/60">Project Intent</label>
                <textarea 
                  rows={2} 
                  required
                  value={formData.projectIntent}
                  onChange={e => setFormData({...formData, projectIntent: e.target.value})}
                  className="w-full bg-transparent border-b border-white/20 outline-none pb-4 text-xl font-medium focus:border-brand-accent transition-colors resize-none" 
                  placeholder="Site Brief"
                ></textarea>
              </div>

              {status && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-6 text-sm font-bold uppercase tracking-widest ${status.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}
                >
                  {status.message}
                </motion.div>
              )}

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-accent text-brand-primary py-6 font-black text-xs uppercase tracking-[0.3em] hover:bg-white transition-all shadow-2xl shadow-brand-accent/5 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Transmitting...' : 'Initiate Consultation'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

