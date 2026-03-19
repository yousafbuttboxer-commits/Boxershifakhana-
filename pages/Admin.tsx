
import React, { useState, useEffect } from 'react';
import { TREATMENTS_DATA } from '../constants';
import { CustomTreatment } from '../types';
import Button from '../components/Button';
import { Save, Trash2, PenTool, CheckCircle, Plus } from 'lucide-react';

const Admin: React.FC = () => {
  const [category, setCategory] = useState(TREATMENTS_DATA[0].id);
  const [name, setName] = useState('');
  const [remedy, setRemedy] = useState('');
  const [savedTreatments, setSavedTreatments] = useState<CustomTreatment[]>([]);
  const [successMsg, setSuccessMsg] = useState('');

  // Load existing data
  useEffect(() => {
    const stored = localStorage.getItem('boxer_mujarbat');
    if (stored) {
      setSavedTreatments(JSON.parse(stored));
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !remedy) return;

    const newTreatment: CustomTreatment = {
      id: Date.now().toString(),
      categoryId: category,
      name,
      remedy,
      timestamp: Date.now()
    };

    const updated = [newTreatment, ...savedTreatments];
    setSavedTreatments(updated);
    localStorage.setItem('boxer_mujarbat', JSON.stringify(updated));

    // Reset form
    setName('');
    setRemedy('');
    setSuccessMsg('Nuskha saved successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  const handleDelete = (id: string) => {
    const updated = savedTreatments.filter(t => t.id !== id);
    setSavedTreatments(updated);
    localStorage.setItem('boxer_mujarbat', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-stone-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-unani-dark rounded-full mb-4 shadow-lg">
            <PenTool className="h-8 w-8 text-unani-gold" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-unani-dark">Hakeem's Desk (Nuskha Naveesi)</h1>
          <p className="text-stone-600 mt-2">Write your Mujarbat (Proven Remedies) here. They will appear on the Treatments page instantly.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-stone-200">
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center">
              <Plus className="mr-2 h-5 w-5 text-unani-primary" /> Add New Mujarbat
            </h2>
            
            <form onSubmit={handleSave} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Select Category (Shoba)</label>
                <select 
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-gold outline-none"
                >
                  {TREATMENTS_DATA.map(c => (
                    <option key={c.id} value={c.id}>{c.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Disease Name (Marz)</label>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Purana Nazla / Chronic Flu"
                  className="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-gold outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Boxer's Remedy (Khas Nuskha)</label>
                <textarea 
                  value={remedy}
                  onChange={(e) => setRemedy(e.target.value)}
                  placeholder="Write your special prescription here..."
                  rows={4}
                  className="w-full p-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-unani-gold outline-none"
                />
              </div>

              <Button type="submit" fullWidth className="flex items-center justify-center">
                <Save className="mr-2 h-5 w-5" /> Save to Website
              </Button>

              {successMsg && (
                <div className="bg-green-100 text-green-800 p-3 rounded-lg flex items-center text-sm font-medium animate-pulse">
                  <CheckCircle className="h-4 w-4 mr-2" /> {successMsg}
                </div>
              )}
            </form>
          </div>

          {/* List Section */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-stone-200 flex flex-col h-[600px]">
            <h2 className="text-xl font-bold text-stone-800 mb-6 flex items-center">
              <CheckCircle className="mr-2 h-5 w-5 text-unani-primary" /> Your Saved Mujarbat
            </h2>
            
            <div className="flex-1 overflow-y-auto pr-2 space-y-4">
              {savedTreatments.length === 0 ? (
                <p className="text-stone-400 text-center italic mt-20">No mujarbat added yet. Write your first one!</p>
              ) : (
                savedTreatments.map(item => (
                  <div key={item.id} className="bg-stone-50 p-4 rounded-xl border border-stone-200 relative group">
                    <button 
                      onClick={() => handleDelete(item.id)}
                      className="absolute top-2 right-2 text-stone-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <h3 className="font-bold text-unani-dark">{item.name}</h3>
                    <p className="text-stone-600 text-sm mt-1">{item.remedy}</p>
                    <span className="inline-block mt-2 text-[10px] bg-unani-gold text-white px-2 py-0.5 rounded-full">
                      {TREATMENTS_DATA.find(c => c.id === item.categoryId)?.title.split('(')[0]}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
