import React from 'react';
import { Droplet, Flame, Wind, Mountain, Quote } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Philosophy Header */}
      <section className="bg-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-unani-dark mb-6">The Philosophy of Unani</h1>
          <p className="text-lg text-stone-600 max-w-3xl mx-auto">
            Originating in Greece and enriched by scholars like Avicenna (Ibn Sina), Unani Medicine views the human body as a microcosm of the universe. Health is the balance of elements, while disease is their dissonance.
          </p>
        </div>
      </section>

      {/* The 4 Humors */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-serif font-bold text-center text-stone-800 mb-16">The Four Humors (Akhlat)</h2>
           <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
             {[
               { name: 'Dam (Blood)', quality: 'Hot & Moist', element: 'Air', icon: Wind, color: 'bg-red-100 text-red-600' },
               { name: 'Balgham (Phlegm)', quality: 'Cold & Moist', element: 'Water', icon: Droplet, color: 'bg-blue-100 text-blue-600' },
               { name: 'Safra (Yellow Bile)', quality: 'Hot & Dry', element: 'Fire', icon: Flame, color: 'bg-amber-100 text-amber-600' },
               { name: 'Sauda (Black Bile)', quality: 'Cold & Dry', element: 'Earth', icon: Mountain, color: 'bg-stone-200 text-stone-600' },
             ].map((humor) => (
               <div key={humor.name} className="flex flex-col items-center text-center p-6 border border-stone-100 rounded-xl hover:shadow-lg transition-shadow">
                 <div className={`p-4 rounded-full ${humor.color} mb-4`}>
                   <humor.icon className="h-8 w-8" />
                 </div>
                 <h3 className="text-xl font-bold text-stone-800 mb-2">{humor.name}</h3>
                 <p className="text-sm font-semibold text-stone-500 mb-1">Quality: {humor.quality}</p>
                 <p className="text-sm text-stone-400">Element: {humor.element}</p>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* Hakeem Profile */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg relative">
                 <img 
                   src="https://picsum.photos/id/1005/600/800" 
                   alt="Hakeem Portrait" 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                   <h3 className="text-white text-2xl font-serif font-bold">Hakeem Abdul Raheem</h3>
                   <p className="text-unani-gold font-medium">Chief Consultant</p>
                 </div>
              </div>
            </div>
            <div className="md:w-2/3">
              <Quote className="h-12 w-12 text-unani-gold/30 mb-6" />
              <h2 className="text-3xl font-serif font-bold text-unani-dark mb-6">A Legacy of Healing</h2>
              <p className="text-stone-600 text-lg leading-relaxed mb-6">
                With over 25 years of clinical experience, Hakeem Abdul Raheem carries forward a family legacy of Unani healers spanning four generations. Holding a B.U.M.S degree from Aligarh Muslim University and a specialized MD in Moalijat (Medicine).
              </p>
              <p className="text-stone-600 text-lg leading-relaxed mb-8">
                "My approach is not just to prescribe herbs, but to understand the patient's Mizaj (Temperament). True healing comes when the body's own governing power (Quwwat-e-Mudabbera) is strengthened."
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 border-t border-stone-200 pt-8">
                <div>
                  <h4 className="text-3xl font-bold text-unani-dark">25+</h4>
                  <p className="text-stone-500 text-sm">Years Experience</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-unani-dark">10k+</h4>
                  <p className="text-stone-500 text-sm">Patients Healed</p>
                </div>
                <div>
                  <h4 className="text-3xl font-bold text-unani-dark">15</h4>
                  <p className="text-stone-500 text-sm">Research Papers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;