import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Icons } from './Icons';

const Contact = () => {
  const [showNotification, setShowNotification] = useState(false);
  const [notifMessage, setNotifMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSendMessage = () => {
    if (!formData.name || !formData.email || !formData.message) {
      setNotifMessage('Please fill all fields! ⚠️');
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
      return;
    }

    setIsSending(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message
    };

    emailjs
      .send(
        'service_0184c7l',   
        'template_dm8m1xn',  
        templateParams,
        'whLJrZZtFGaaW29DZ'    
      )
      .then(() => {
        setNotifMessage('Message Sent Successfully! ✨');
        setShowNotification(true);
        setFormData({ name: '', email: '', message: '' });
        setIsSending(false);
        setTimeout(() => setShowNotification(false), 3000);
      })
      .catch(() => {
        setNotifMessage('Something went wrong. Try again! ❌');
        setShowNotification(true);
        setIsSending(false);
        setTimeout(() => setShowNotification(false), 3000);
      });
  };

  return (
    <section id="contact" className="py-20 px-6 w-full relative">
      {showNotification && (
        <div className="fixed top-10 right-10 bg-[#FF9A86] text-white px-8 py-4 rounded-2xl shadow-2xl z-[9999] font-black animate-bounce">
          {notifMessage}
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border-[8px] border-white">
          <div className="flex flex-col">
            <h2 className="text-5xl font-black mb-8 leading-tight">Let's <span className="text-[#FFB399]">Talk.</span></h2>
            <p className="text-lg font-bold italic opacity-70 mb-10">I'm currently looking for new opportunities in React Development.</p>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="text-[#FF9A86]"><Icons.Mail /></div> 
                <div className="break-all font-bold"><strong>Email:</strong> hareemfatima.0504@gmail.com</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-[#FF9A86] font-bold">📞</div> 
                <div className="font-bold"><strong>Phone:</strong> 03261554359</div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
               <a href="https://github.com/realhareem" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#FFF0BE] rounded-2xl flex items-center justify-center text-[#FF9A86] hover:bg-[#FF9A86] hover:text-white transition-all shadow-lg"><Icons.Github /></a>
               <a href="https://www.linkedin.com/in/fatima-shafiq-b3857141b/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-[#FFF0BE] rounded-2xl flex items-center justify-center text-[#FF9A86] hover:bg-[#FF9A86] hover:text-white transition-all shadow-lg"><Icons.Linkedin /></a>
            </div>
          </div>
          
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Your Name" 
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-6 py-4 rounded-[2rem] bg-[#FFF0BE]/40 border-4 border-white outline-none focus:border-[#FFB399] transition-all font-bold" 
            />
            <input 
              type="email" 
              placeholder="Your Email" 
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-6 py-4 rounded-[2rem] bg-[#FFF0BE]/40 border-4 border-white outline-none focus:border-[#FFB399] transition-all font-bold" 
            />
            <textarea 
              placeholder="Your Message" 
              rows="3" 
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full px-6 py-4 rounded-[2rem] bg-[#FFF0BE]/40 border-4 border-white outline-none focus:border-[#FFB399] transition-all font-bold resize-none">
            </textarea>
            
            <button 
              onClick={handleSendMessage}
              disabled={isSending}
              className="w-full py-4 bg-[#FF9A86] text-white rounded-[2rem] font-black text-lg shadow-xl hover:bg-[#FFB399] transition-all disabled:opacity-60"
            >
              {isSending ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;