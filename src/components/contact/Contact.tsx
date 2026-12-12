import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Map, Send, MessageSquare, Globe } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input, Textarea } from '../ui/Input';
import { useToast } from '../ui/Toast';

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In production, this would be an actual API call
    // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
    
    toast('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Our Atelier',
      details: ['123 Patisserie Lane', 'San Francisco, CA 94102', 'By appointment only'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (415) 555-0123', 'Mon–Fri: 9am–6pm PST', 'Sat: 10am–4pm PST'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['hello@eclatpatisserie.com', 'orders@eclatpatisserie.com', 'Response within 24 hours'],
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Monday–Friday: 9:00–18:00', 'Saturday: 10:00–16:00', 'Sunday: Closed'],
    },
  ];

  return (
    <section 
      id="contact"
      className="relative py-24 md:py-32 lg:py-40 bg-eclat-cream"
      aria-labelledby="contact-title"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-eclat-gold/20 text-eclat-gold text-xs font-medium tracking-widest uppercase mb-6">
            Get In Touch
          </span>
          <h2 id="contact-title" className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.1] text-eclat-charcoal tracking-tight mb-6">
            Let\'s Create Something{' '}
            <span className="text-eclat-gold">Beautiful</span>
          </h2>
          <p className="text-lg md:text-xl text-eclat-chocolate/60 leading-relaxed">
            Have questions about a custom order? Want to visit our atelier? We\'d love to hear from you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-16 lg:mb-20"
        >
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="bg-eclat-ivory/50 rounded-2xl p-8 border border-eclat-ivory"
            >
              <div className="w-14 h-14 rounded-full bg-eclat-gold/10 border border-eclat-gold/30 flex items-center justify-center mb-6">
                <item.icon className="w-7 h-7 text-eclat-gold" />
              </div>
              <h3 className="font-serif text-xl font-medium text-eclat-charcoal mb-4">{item.title}</h3>
              <ul className="space-y-2 text-eclat-chocolate/70">
                {item.details.map((detail, i) => (
                  <li key={i} className="text-base leading-relaxed">{detail}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16"
        >
          <div className="space-y-8">
            <h3 className="font-serif text-2xl md:text-3xl font-medium text-eclat-charcoal">
              Send Us a Message
            </h3>
            <p className="text-eclat-chocolate/60 leading-relaxed">
              Fill out the form below and our team will respond within 24 hours. 
              For urgent inquiries, please call us directly.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Full Name"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  required
                  autoComplete="name"
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  required
                  autoComplete="email"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                  autoComplete="tel"
                />
                <Input
                  label="Subject"
                  placeholder="Custom cake inquiry, wholesale, etc."
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                />
              </div>
              <Textarea
                label="Message"
                placeholder="Tell us about your vision, occasion, timeline, and any special requests..."
                value={formData.message}
                onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                rows={5}
                required
              />
              <Button type="submit" variant="primary" size="lg" fullWidth disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-5 h-5 ml-2" />
                  </>
                )}
              </Button>
            </form>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-eclat-ivory border border-eclat-ivory">
              <div className="w-full h-full flex items-center justify-center bg-eclat-ivory">
                <Map className="w-16 h-16 text-eclat-chocolate/20" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <MapPin className="w-12 h-12 text-eclat-gold mx-auto mb-4" />
                  <p className="font-serif text-xl text-eclat-charcoal mb-2">Interactive Map</p>
                  <p className="text-eclat-chocolate/60">
                    Map integration ready for Google Maps API or Mapbox. 
                    Configure with your business location.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 right-6 lg:bottom-8 lg:right-8 bg-eclat-cream rounded-2xl p-6 shadow-2xl border border-eclat-ivory max-w-xs">
              <h4 className="font-serif text-lg font-medium text-eclat-charcoal mb-3">Find Us</h4>
              <address className="text-eclat-chocolate/70 not-italic space-y-2">
                <p>123 Patisserie Lane</p>
                <p>San Francisco, CA 94102</p>
                <p className="pt-2 border-t border-eclat-ivory">
                  <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-eclat-gold hover:underline flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    Get Directions
                  </a>
                </p>
              </address>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 lg:mt-24 pt-16 lg:pt-20 border-t border-eclat-gold/20"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <span className="font-serif text-xl text-eclat-charcoal">Follow Our Journey</span>
              <div className="flex gap-3">
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-eclat-ivory border border-eclat-ivory flex items-center justify-center text-eclat-chocolate/60 hover:text-eclat-gold hover:border-eclat-gold/30 transition-all" aria-label="Instagram">
                  <Globe className="w-5 h-5" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full bg-eclat-ivory border border-eclat-ivory flex items-center justify-center text-eclat-chocolate/60 hover:text-eclat-gold hover:border-eclat-gold/30 transition-all" aria-label="Facebook">
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>
            <p className="text-eclat-chocolate/50 text-sm">@eclatpatisserie</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}