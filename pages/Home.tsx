import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, ShieldCheck, User } from 'lucide-react';
import Button from '../components/Button';
import { PageRoute } from '../types';
import { TREATMENTS_DATA, ICON_MAP } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1501854140884-074cf2a1a746?auto=format&fit=crop&w=1920&q=80" 
            alt="Nature Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-unani-dark/80" />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/20">
            <Leaf className="h-4 w-4 text-unani-gold" />
            <span className="text-emerald-50 text-sm font-medium tracking-wide">Boxer Shifa Khana</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
            Karo Knockout Har Beemari Ko <br />
            <span className="text-emerald-200">Boxer Shifa Khanay Ke Saath</span>
          </h1>
          <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light">
            Restoring your body's natural balance through the time-tested principles of Tibb-e-Unani. Safe, natural, and effective.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to={PageRoute.CONTACT}>
              <Button className="text-lg px-8 py-4">Book a Consultation</Button>
            </Link>
            <Link to={PageRoute.TREATMENTS}>
              <Button variant="outline" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-unani-dark">
                Explore Treatments
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-unani-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-unani-dark">The Science of Balance</h2>
              <div className="w-20 h-1 bg-unani-gold"></div>
              <p className="text-stone-600 leading-relaxed text-lg">
                Unani medicine is based on the concept of the four humors: <strong>Dam (Blood)</strong>, <strong>Balgham (Phlegm)</strong>, <strong>Safra (Yellow Bile)</strong>, and <strong>Sauda (Black Bile)</strong>. 
                Health is a state of equilibrium among these humors.
              </p>
              <p className="text-stone-600 leading-relaxed text-lg">
                At <strong>Boxer Shifa Khana</strong>, we analyze your unique Temperament (Mizaj) to identify imbalances and treat the root cause of your ailment, not just the symptoms.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="flex items-center space-x-3">
                  <ShieldCheck className="text-unani-primary h-6 w-6" />
                  <span className="font-semibold text-stone-800">100% Natural</span>
                </div>
                <div className="flex items-center space-x-3">
                  <User className="text-unani-primary h-6 w-6" />
                  <span className="font-semibold text-stone-800">Personalized Care</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 border-2 border-unani-gold/30 rounded-lg transform rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1540544660431-987048f801e9?auto=format&fit=crop&w=800&q=80" 
                alt="Herbs and Mortar" 
                className="relative rounded-lg shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Treatment Highlights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-unani-dark mb-4">Holistic Treatments</h2>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">Comprehensive care addressing every part of your body.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TREATMENTS_DATA.slice(0, 3).map((category) => {
               const Icon = ICON_MAP[category.iconName];
               return (
                <div key={category.id} className="group bg-stone-50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={category.image} 
                      alt={category.title} 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-emerald-100 rounded-lg text-unani-dark">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-stone-800">{category.title}</h3>
                    </div>
                    <p className="text-stone-600 mb-6">{category.description}</p>
                    <Link to={PageRoute.TREATMENTS} className="inline-flex items-center text-unani-gold font-bold hover:text-amber-700 transition-colors">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link to={PageRoute.TREATMENTS}>
              <Button variant="outline">View All Treatments</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-unani-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           {/* Abstract pattern or texture could go here */}
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
           </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">Ready to Restore Balance?</h2>
          <p className="text-emerald-100 text-lg md:text-xl mb-8">
            Schedule a consultation with our experienced Hakeem and begin your journey to natural wellness.
          </p>
          <Link to={PageRoute.CONTACT}>
            <Button variant="secondary" className="px-10 py-4 text-lg shadow-lg">Book Consultation Now</Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;