
import React, { useState } from 'react';
import { Camera, MapPin, CheckCircle2, ChevronRight, Palmtree, Mountain, History, Camera as CameraIcon, Users, Music } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Beaches', 'Foodie']);

  const interests = [
    { label: 'Beaches', icon: Palmtree },
    { label: 'Mountains', icon: Mountain },
    { label: 'History', icon: History },
    { label: 'Foodie', icon: CameraIcon },
    { label: 'Photography', icon: Camera },
    { label: 'Solo Travel', icon: Users },
    { label: 'Nightlife', icon: Music },
  ];

  const toggleInterest = (label: string) => {
    if (selectedInterests.includes(label)) {
      setSelectedInterests(selectedInterests.filter(i => i !== label));
    } else {
      setSelectedInterests([...selectedInterests, label]);
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark flex flex-col">
      <header className="p-8 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold text-lg">T</div>
          <span className="font-bold text-xl">Travo</span>
        </div>
        <button onClick={onComplete} className="text-slate-500 hover:text-primary transition-colors text-sm font-medium">Skip for now</button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-3xl">
          <div className="mb-12">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h1 className="text-4xl font-extrabold mb-2 tracking-tight">Let's set up your base camp.</h1>
                <p className="text-slate-500 dark:text-slate-400">Help us connect you with the right travelers and destinations.</p>
              </div>
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Step {step} of 3</span>
            </div>
            <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(step / 3) * 100}%` }} />
            </div>
          </div>

          <div className="bg-white dark:bg-surface-dark rounded-3xl p-8 md:p-12 shadow-2xl border border-slate-200 dark:border-slate-800">
            <div className="grid md:grid-cols-12 gap-12">
              <div className="md:col-span-4 flex flex-col items-center">
                <div className="relative group cursor-pointer">
                  <div className="w-40 h-40 rounded-full bg-slate-100 dark:bg-slate-800 border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center transition-all group-hover:border-primary">
                    <Camera size={40} className="text-slate-400 mb-2 group-hover:text-primary transition-colors" />
                    <span className="text-[10px] font-bold text-slate-500 tracking-wider">UPLOAD PHOTO</span>
                  </div>
                  <div className="absolute inset-0 rounded-full bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="mt-4 text-[10px] text-slate-500 text-center uppercase tracking-widest font-bold">Recommended: 400x400px</p>
              </div>

              <div className="md:col-span-8 space-y-10">
                <div className="space-y-6">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Current Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary transition-all" placeholder="e.g. Bali, Indonesia" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Short Bio</label>
                    <textarea className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl py-3.5 px-4 text-sm focus:ring-2 focus:ring-primary transition-all resize-none h-32" placeholder="Tell us about your travel style..." />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="text-primary" size={18} />
                    <h3 className="font-bold text-sm uppercase tracking-widest">Travel Interests</h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {interests.map((item) => {
                      const isSelected = selectedInterests.includes(item.label);
                      return (
                        <button
                          key={item.label}
                          onClick={() => toggleInterest(item.label)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                            isSelected 
                              ? 'bg-primary/20 border-primary text-primary' 
                              : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 hover:border-slate-400'
                          }`}
                        >
                          <item.icon size={16} />
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button onClick={onComplete} className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-2xl font-bold shadow-xl shadow-primary/30 transition-all transform active:scale-95 flex items-center justify-center gap-2">
                  Complete Profile
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Onboarding;
