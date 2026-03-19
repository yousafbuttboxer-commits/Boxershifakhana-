
import React, { useState } from 'react';
import Button from '../components/Button';
import { Calendar, Clock, Phone, MapPin, CheckCircle, MessageCircle, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    type: 'In-Clinic',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log(formData);
    setIsSubmitted(true);
    // In a real app, send to backend here
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-stone-50 px-4">
        <div className="bg-white p-12 rounded-3xl shadow-xl text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-serif font-bold text-unani-dark mb-4">Request Received</h2>
          <p className="text-stone-600 mb-8">
            Thank you, {formData.name}. We have received your appointment request. Our clinic coordinator will call you shortly at {formData.phone} to confirm the timing based on Hakeem's availability.
          </p>
          <Button onClick={() => setIsSubmitted(false)} variant="outline">Book Another</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen">
      <div className="bg-unani-dark text-white py-16 text-center">
        <h1 className="text-4xl font-serif font-bold mb-4">Book a Consultation</h1>
        <p className="text-emerald-100">Begin your journey to better health today.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Booking Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-serif font-bold text-stone-800 mb-6">Appointment Details</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-stone-700 mb-1">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-dark focus:border-transparent outline-none transition-all"
                  placeholder="e.g. John Doe"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-dark focus:border-transparent outline-none transition-all"
                    placeholder="0300-1234567"
                  />
                </div>
                <div>
                   <label htmlFor="date" className="block text-sm font-medium text-stone-700 mb-1">Preferred Date</label>
                   <input
                    type="date"
                    id="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-dark focus:border-transparent outline-none transition-all"
                   />
                </div>
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-stone-700 mb-1">Consultation Type</label>
                <select
                  id="type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-dark focus:border-transparent outline-none transition-all bg-white"
                >
                  <option>In-Clinic Visit</option>
                  <option>Online Video Consultation (WhatsApp)</option>
                  <option>Home Visit (Senior Citizens)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-1">Main Concern / Symptoms</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-dark focus:border-transparent outline-none transition-all"
                  placeholder="Describe your health issue briefly..."
                ></textarea>
              </div>

              <Button type="submit" fullWidth className="text-lg py-4">Confirm Request</Button>
            </form>
          </div>

          {/* Contact Info & Process */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-serif font-bold text-stone-800 mb-6">Clinic Information</h3>
              <div className="space-y-6">
                 <div className="flex items-start space-x-4">
                   <div className="bg-emerald-100 p-3 rounded-lg text-unani-dark">
                     <MapPin className="h-6 w-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-stone-800">Visit Us</h4>
                     <p className="text-stone-600">123 Herbal Lane, Wellness District<br />Green City, Pakistan</p>
                   </div>
                 </div>
                 <div className="flex items-start space-x-4">
                   <div className="bg-emerald-100 p-3 rounded-lg text-unani-dark">
                     <Phone className="h-6 w-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-stone-800">Call / WhatsApp</h4>
                     <p className="text-stone-600">
                       <a href="https://wa.me/923417764717" className="hover:text-green-600 transition-colors font-semibold">
                         +92 341 7764717
                       </a>
                       <br />Mon-Sat: 9am - 9pm
                     </p>
                   </div>
                 </div>
                 <div className="flex items-start space-x-4">
                   <div className="bg-emerald-100 p-3 rounded-lg text-unani-dark">
                     <Mail className="h-6 w-6" />
                   </div>
                   <div>
                     <h4 className="font-bold text-stone-800">Email Us</h4>
                     <p className="text-stone-600">
                       <a href="mailto:yousafbuttboxer@gmail.com" className="hover:text-green-600 transition-colors font-semibold">
                         yousafbuttboxer@gmail.com
                       </a>
                     </p>
                   </div>
                 </div>
                 
                 {/* WhatsApp Direct Button */}
                 <a 
                   href="https://wa.me/923417764717"
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="flex items-center justify-center space-x-2 bg-green-500 hover:bg-green-600 text-white p-4 rounded-xl shadow-md transition-all w-full"
                 >
                   <MessageCircle className="h-6 w-6" />
                   <span className="font-bold text-lg">Chat on WhatsApp</span>
                 </a>
              </div>
            </div>

            <div className="bg-amber-50 p-8 rounded-2xl border border-amber-100">
               <h3 className="text-xl font-serif font-bold text-amber-800 mb-4">The Consultation Process</h3>
               <ol className="relative border-l border-amber-200 ml-3 space-y-6">
                 <li className="pl-6 relative">
                   <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-amber-400"></span>
                   <h4 className="font-bold text-stone-800">1. Pulse Diagnosis (Nabz)</h4>
                   <p className="text-sm text-stone-600">The Hakeem examines the pulse to determine your Mizaj.</p>
                 </li>
                 <li className="pl-6 relative">
                   <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-amber-400"></span>
                   <h4 className="font-bold text-stone-800">2. Observation</h4>
                   <p className="text-sm text-stone-600">Examination of physical indicators (skin, eyes, tongue).</p>
                 </li>
                 <li className="pl-6 relative">
                   <span className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-amber-400"></span>
                   <h4 className="font-bold text-stone-800">3. Prescription</h4>
                   <p className="text-sm text-stone-600">Personalized herbal formulation and diet plan (Ilaj-bil-Ghiza).</p>
                 </li>
               </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
