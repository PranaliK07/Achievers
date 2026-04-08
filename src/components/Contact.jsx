import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';

const WhatsAppIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M16.004 2.667C8.64 2.667 2.669 8.637 2.669 16c0 2.371.642 4.69 1.858 6.71L2.667 29.333l6.78-1.775A13.3 13.3 0 0 0 16.004 29.333c7.363 0 13.33-5.97 13.33-13.333S23.367 2.667 16.004 2.667Zm0 2.667c5.89 0 10.664 4.776 10.664 10.666 0 5.89-4.775 10.667-10.664 10.667a10.62 10.62 0 0 1-5.388-1.464l-.387-.232-3.994 1.046 1.064-3.889-.253-.4A10.62 10.62 0 0 1 5.333 16c0-5.89 4.776-10.666 10.671-10.666Zm-3.245 5.019c-.2 0-.527.075-.803.373-.276.3-1.052 1.028-1.052 2.505 0 1.478 1.077 2.908 1.226 3.11.15.2 2.1 3.21 5.1 4.376.713.275 1.27.44 1.704.563.716.205 1.368.176 1.883.107.574-.08 1.769-.723 2.018-1.42.25-.698.25-1.295.175-1.42-.075-.124-.276-.2-.576-.348-.3-.15-1.775-.876-2.05-.977-.275-.1-.476-.149-.676.15-.2.3-.773.977-.95 1.177-.176.2-.351.225-.651.075-.3-.15-1.265-.466-2.41-1.487-.891-.795-1.493-1.775-1.668-2.075-.176-.3-.019-.462.131-.611.135-.134.3-.35.45-.524.15-.176.2-.3.3-.5.1-.2.05-.374-.025-.524-.075-.15-.676-1.628-.927-2.228-.243-.585-.49-.505-.676-.514l-.575-.01Z" />
  </svg>
);

const WHATSAPP_NUMBER = '919730489571'; // 91 = India country code

const Contact = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.id]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, phone, message } = form;
    const lines = [
      `🎓 *ACHIEVER'S SCIENCE ACADEMY*`,
      `📌 *New Student Enquiry*`,
      `┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
      ``,
      `👤 *STUDENT DETAILS*`,
      `• *Name   :* ${firstName} ${lastName}`,
      `• *Email  :* ${email || 'Not provided'}`,
      `• *Phone  :* ${phone || 'Not provided'}`,
      ``,
      `💬 *MESSAGE*`,
      `• ${message}`,
      ``,
      `┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈`,
      `_📅 ${new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}_`,
      `_🌐 Via achieveracademy.edu_`,
    ];
    const text = lines.join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    setForm({ firstName: '', lastName: '', email: '', phone: '', message: '' });
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-24 bg-accent dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-dark dark:text-white mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 text-lg">We are here to help and answer any question you might have.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white dark:bg-gray-800 rounded-3xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700 transition-colors duration-300">

          {/* Left: Form */}
          <div className="p-8 md:p-12">
            <h3 className="text-2xl font-bold text-dark dark:text-white mb-2">Send us a message</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 flex items-center gap-1.5">
              <WhatsAppIcon className="w-4 h-4 text-green-500" />
              Your message will be sent directly via WhatsApp
            </p>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input required type="text" id="firstName" value={form.firstName} onChange={handleChange} className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none" placeholder="First Name" />
                </div>
                <div>
                  <input required type="text" id="lastName" value={form.lastName} onChange={handleChange} className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none" placeholder="Last Name" />
                </div>
              </div>

              <div>
                <input type="email" id="email" value={form.email} onChange={handleChange} className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none" placeholder="Email Address" />
              </div>

              <div>
                <input type="tel" id="phone" value={form.phone} onChange={handleChange} className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none" placeholder="Phone Number" />
              </div>

              <div>
                <textarea required id="message" rows="5" value={form.message} onChange={handleChange} className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-dark dark:text-white focus:ring-2 focus:ring-primary focus:border-primary transition-colors outline-none resize-none" placeholder="How can we help you? (Enter your message here)"></textarea>
              </div>

              <button
                type="submit"
                className={`w-full font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 ${sent ? 'bg-green-500 hover:bg-green-600' : 'bg-primary hover:bg-primary-light'} text-white`}
              >
                {sent ? (
                  <><CheckCircle className="w-5 h-5" /> Opening WhatsApp…</>
                ) : (
                  <><WhatsAppIcon className="w-5 h-5" /> Send via WhatsApp</>
                )}
              </button>
            </form>
          </div>

          {/* Right: Info & Map Placeholder */}
          <div className="bg-primary p-8 md:p-12 text-white flex flex-col justify-between relative overflow-hidden">
            {/* Decorative background circle */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
              <div className="space-y-6">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=18.182112133112913,74.60925064245424"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Our Location</h4>
                    <p className="text-white/80 group-hover:underline transition-all">Mutha Height Building, Near Mahindra Showroom, Opposite V P College, Rural, Baramati-413102, Maharashtra</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm transition-colors">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Phone Numbers</h4>
                    <div className="flex flex-col gap-1">
                      <a href="tel:+918237895800" className="text-white/80 hover:text-white hover:underline transition-all">+91 9096424364</a>
                      <a href="tel:+919730489571" className="text-white/80 hover:text-white hover:underline transition-all">+91 9730489571</a>
                    </div>
                  </div>
                </div>

                <a href="mailto:info@achieveracademy.edu" className="flex items-center gap-4 group cursor-pointer hover:opacity-90 transition-opacity">
                  <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm group-hover:bg-white/30 transition-colors">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">Email Address</h4>
                    <p className="text-white/80 group-hover:underline transition-all">info@achieveracademy.edu</p>
                  </div>
                </a>

                <a
                  href="https://wa.me/919096424364"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <div className="bg-green-400/20 p-3 rounded-lg backdrop-blur-sm group-hover:bg-green-400/30 transition-colors">
                    <WhatsAppIcon className="w-6 h-6 text-green-300" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg">WhatsApp</h4>
                    <p className="text-white/80 group-hover:underline transition-all">+91 9096424364</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="mt-12 rounded-xl overflow-hidden shadow-2xl border-4 border-white/20 h-64 relative bg-blue-50">
              <iframe
                src="https://maps.google.com/maps?q=18.182112133112913,74.60925064245424&z=15&output=embed"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Achiever Academy Location"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
