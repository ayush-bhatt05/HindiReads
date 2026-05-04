import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    Swal.fire({ icon: 'success', title: 'Message sent', text: 'We will get back to you soon.' });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="py-10">
      <div className="mb-8 text-center">
        <p className="section-kicker">Support</p>
        <h1 className="section-title mt-2">Contact Us</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="premium-panel p-6">
          <h3 className="text-2xl font-black text-ink dark:text-white">Get in Touch</h3>
          <div className="mt-6 space-y-4">
            {[
              { icon: FiMapPin, title: 'Address', value: 'HindiReads, New Delhi, India' },
              { icon: FiMail, title: 'Email', value: 'hello@hindireads.com' },
              { icon: FiPhone, title: 'Phone', value: '+91 98765 43210' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="interactive-card flex items-start gap-4 p-4">
                  <div className="icon-btn flex-shrink-0 text-primary"><Icon /></div>
                  <div>
                    <p className="font-black text-ink dark:text-white">{item.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.value}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="premium-panel space-y-5 p-6">
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required className="input-premium" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-premium" />
          </div>
          <div>
            <label className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Message</label>
            <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required className="input-premium resize-none"></textarea>
          </div>
          <button type="submit" className="btn-primary w-full">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
