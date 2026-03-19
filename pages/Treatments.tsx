
import React, { useState, useEffect } from 'react';
import { TREATMENTS_DATA, ICON_MAP } from '../constants';
import { CheckCircle2, Search, Sparkles, X, Activity, FileText, MessageCircle, Star } from 'lucide-react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';
import { PageRoute, CustomTreatment, TreatmentCategory } from '../types';

const Treatments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [allTreatments, setAllTreatments] = useState<TreatmentCategory[]>(TREATMENTS_DATA);

  // Load custom mujarbat and merge with static data
  useEffect(() => {
    const stored = localStorage.getItem('boxer_mujarbat');
    if (stored) {
      const customItems: CustomTreatment[] = JSON.parse(stored);
      
      // Deep copy existing data to avoid mutation issues
      const updatedData = TREATMENTS_DATA.map(category => ({
        ...category,
        treatments: [...category.treatments]
      }));

      // Inject custom items into their respective categories
      customItems.forEach(item => {
        const catIndex = updatedData.findIndex(c => c.id === item.categoryId);
        if (catIndex > -1) {
          updatedData[catIndex].treatments.unshift({
            name: item.name,
            remedy: item.remedy,
            isMujarbat: true // Flag to style differently
          });
        }
      });

      setAllTreatments(updatedData);
    }
  }, []);

  // Filter logic
  const filteredTreatments = allTreatments.filter((category) => {
    const term = searchTerm.toLowerCase();
    const titleMatch = category.title.toLowerCase().includes(term);
    const treatmentMatch = category.treatments.some(t => 
      t.name.toLowerCase().includes(term) || t.remedy.toLowerCase().includes(term)
    );
    return titleMatch || treatmentMatch;
  });

  const highlightMatch = (text: string) => {
    if (!searchTerm) return text;
    const escapedTerm = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const parts = text.split(new RegExp(`(${escapedTerm})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === searchTerm.toLowerCase() 
        ? <span key={i} className="bg-yellow-200 text-stone-900 px-1 rounded shadow-sm font-bold">{part}</span> 
        : part
    );
  };

  return (
    <div className="bg-stone-50 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-unani-dark text-white pt-20 pb-24 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
             <path d="M0 100 C 20 0 50 0 100 100 Z" fill="white" />
          </svg>
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Expert Treatments (Ilaj)</h1>
          <p className="text-xl text-emerald-100 max-w-3xl mx-auto mb-10">
            Professional Unani protocols including <span className="text-unani-gold font-bold">Boxer's Special Mujarbat</span>.
            <br/><span className="text-sm opacity-80 mt-2 block">(Data provided by Chief Hakeem)</span>
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-stone-400 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Search disease... (e.g. Yarqan, Migraine, Gurda)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-full text-stone-800 shadow-lg focus:outline-none focus:ring-4 focus:ring-emerald-500/30 transition-all placeholder:text-stone-400"
              />
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-stone-400 hover:text-stone-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        
        {/* No Results Fallback */}
        {filteredTreatments.length === 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-12 text-center max-w-2xl mx-auto">
            <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles className="h-8 w-8 text-unani-dark" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-stone-800 mb-4">Treatment Not Listed?</h3>
            <p className="text-stone-600 mb-8">
              We couldn't find "{searchTerm}" in our main list, but our Hakeem likely treats it. 
              Unani medicine treats the root cause, covering thousands of conditions.
            </p>
            <p className="text-sm font-bold text-unani-gold uppercase tracking-wider mb-6">Ask Hakeem AI for instant advice</p>
            <Link to={PageRoute.CONTACT}>
               <Button>Book General Consultation</Button>
            </Link>
          </div>
        )}

        {/* Results List */}
        <div className="space-y-12">
          {filteredTreatments.map((category) => {
            const Icon = ICON_MAP[category.iconName] || Activity;
            
            return (
              <div 
                id={category.id} 
                key={category.id} 
                className={`bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col transition-all hover:shadow-2xl border border-stone-100`}
              >
                {/* Header Section */}
                <div className="flex flex-col md:flex-row border-b border-stone-100">
                   <div className="md:w-1/3 h-48 md:h-auto relative">
                      <img 
                        src={category.image} 
                        alt={category.title} 
                        className="w-full h-full object-cover absolute inset-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:bg-gradient-to-r" />
                      <div className="absolute bottom-4 left-4 text-white md:hidden">
                        <h3 className="text-2xl font-bold flex items-center">
                          <Icon className="mr-2 h-6 w-6" /> {category.title}
                        </h3>
                      </div>
                   </div>
                   <div className="md:w-2/3 p-6 md:p-8 bg-white flex flex-col justify-center">
                      <div className="hidden md:flex items-center space-x-3 mb-4">
                        <div className="p-2 bg-emerald-100 rounded-lg text-unani-dark">
                          <Icon className="h-6 w-6" />
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-unani-dark">{category.title}</h2>
                      </div>
                      <p className="text-stone-600 leading-relaxed mb-4">
                        {category.description}
                      </p>
                      <div className="flex">
                         <Link to={PageRoute.CONTACT}>
                           <Button variant="outline" className="text-sm py-2 px-4">Book Appointment</Button>
                         </Link>
                      </div>
                   </div>
                </div>

                {/* Treatment List */}
                <div className="bg-stone-50 p-6 md:p-8">
                  <h4 className="text-sm font-bold text-unani-dark uppercase tracking-wider mb-6 flex items-center border-b border-stone-200 pb-2">
                     <FileText className="h-4 w-4 mr-2" />
                     Clinical Protocols & Mujarbat
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                    {category.treatments.map((t, idx) => (
                      <div 
                        key={idx} 
                        className={`flex flex-col p-4 rounded-lg shadow-sm border transition-all ${
                          t.isMujarbat 
                            ? 'bg-amber-50 border-amber-200 ring-1 ring-amber-300' 
                            : 'bg-white border-stone-100 hover:border-unani-gold/50'
                        }`}
                      >
                         <div className="flex items-start mb-3">
                           {t.isMujarbat ? (
                             <Star className="h-5 w-5 text-amber-500 mr-3 mt-0.5 shrink-0 fill-current" />
                           ) : (
                             <CheckCircle2 className="h-5 w-5 text-unani-gold mr-3 mt-0.5 shrink-0" />
                           )}
                           
                           <div className="flex flex-col w-full">
                             <div className="flex justify-between items-start">
                               <span className="text-stone-900 text-lg font-bold mb-2">
                                 {highlightMatch(t.name)}
                               </span>
                               {t.isMujarbat && (
                                 <span className="bg-amber-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                                   Boxer's Mujarbat
                                 </span>
                               )}
                             </div>
                             
                             <div className={`${t.isMujarbat ? 'bg-white' : 'bg-emerald-50'} p-3 rounded-md border ${t.isMujarbat ? 'border-amber-100' : 'border-emerald-100'}`}>
                                <span className={`${t.isMujarbat ? 'text-amber-800' : 'text-emerald-800'} text-sm font-medium block`}>
                                  {t.isMujarbat ? 'Special Formulation (خاص نسخہ):' : 'Recommendation (نسخہ):'}
                                </span>
                                <span className="text-stone-700 text-sm italic">
                                  {highlightMatch(t.remedy)}
                                </span>
                             </div>
                           </div>
                         </div>
                         
                         <a 
                           href={`https://wa.me/923417764717?text=${encodeURIComponent(`Salam Hakeem Sahab, I saw your ${t.isMujarbat ? 'Mujarbat' : 'treatment'} for ${t.name}, I want to discuss.`)}`}
                           target="_blank"
                           rel="noopener noreferrer"
                           className={`mt-2 ml-8 flex items-center justify-center space-x-2 text-sm font-bold py-2 px-4 rounded-full border transition-colors ${
                             t.isMujarbat
                               ? 'bg-amber-100 text-amber-800 border-amber-300 hover:bg-amber-200'
                               : 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100'
                           }`}
                         >
                           <MessageCircle className="h-4 w-4" />
                           <span>{t.isMujarbat ? 'Order This Medicine' : 'خاص علاج کے لیے رابطہ کریں'}</span>
                         </a>
                      </div>
                    ))}
                  </div>
                  <div className="mt-8 pt-4 border-t border-stone-200 text-center">
                     <p className="text-xs text-stone-500 italic bg-yellow-50 inline-block px-4 py-2 rounded-full border border-yellow-100">
                       <span className="font-bold text-yellow-700">Disclaimer:</span> Exact dosage depends on Mizaj.
                     </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Treatments;
