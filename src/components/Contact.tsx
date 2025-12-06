import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

export const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-4 bg-white border-t border-gray-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Contact Info */}
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Connect With Us</h2>
          <p className="text-gray-600 mb-12 text-lg">
            Ready to Transform Your Business Landscape? Let's discuss how our expertise can help your business thrive.
          </p>

          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-intelli-green/20 text-intelli-green-dark">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-gray-900 font-bold">Phone</h3>
                <p className="text-gray-600">(201) 822-1165</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-intelli-blue/10 text-intelli-blue">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-gray-900 font-bold">Email</h3>
                <p className="text-gray-600">info@theintelli.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-purple-100 text-purple-600">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-gray-900 font-bold">Location</h3>
                <p className="text-gray-600">New Jersey, USA</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white p-8 rounded-2xl border border-gray-200 shadow-xl relative overflow-hidden"
        >
          {formState === 'success' ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-10 animate-in fade-in duration-500">
              <CheckCircle className="w-16 h-16 text-intelli-green mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-600 text-center px-8">
                Thank you for reaching out. Our team will get back to you within 24 hours.
              </p>
              <button 
                onClick={() => setFormState('idle')}
                className="mt-8 text-intelli-blue font-semibold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className={`space-y-6 transition-opacity duration-300 ${formState === 'submitting' ? 'opacity-50 pointer-events-none' : ''}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                <input required type="text" className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:border-intelli-blue focus:ring-1 focus:ring-intelli-blue focus:outline-none transition-all" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <input required type="email" className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:border-intelli-blue focus:ring-1 focus:ring-intelli-blue focus:outline-none transition-all" placeholder="your@email.com" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
              <select className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:border-intelli-blue focus:ring-1 focus:ring-intelli-blue focus:outline-none transition-all">
                <option>General Inquiry</option>
                <option>Cloud Solutions</option>
                <option>AI Innovation</option>
                <option>Data Analytics</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
              <textarea required rows={4} className="w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 text-gray-900 focus:border-intelli-blue focus:ring-1 focus:ring-intelli-blue focus:outline-none transition-all" placeholder="How can we help you?"></textarea>
            </div>

            <button disabled={formState === 'submitting'} className="w-full bg-intelli-blue hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition-all flex items-center justify-center gap-2 group shadow-md hover:shadow-lg disabled:opacity-70">
              {formState === 'submitting' ? 'Sending...' : 'Send Message'}
              {!formState && <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};