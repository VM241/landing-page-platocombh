import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Features from './components/Features';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import { TESTIMONIALS } from './constants';
import { Quote, Star } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="font-sans text-slate-800 bg-slate-50">
      <Header />
      <main>
        <Hero />
        <Services />
        <Features />
        
        {/* Testimonials Section */}
        <section className="py-24 bg-slate-900 text-white relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-plato-700 via-plato-accent to-plato-700"></div>
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold mb-4">Confiança de quem entende</h2>
                    <p className="text-slate-400">O que dizem mecânicos, frotistas e agricultores parceiros.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((t, i) => (
                        <div key={i} className="bg-slate-800/50 p-8 rounded-xl border border-slate-700 hover:border-plato-accent transition-all hover:transform hover:-translate-y-1 shadow-lg">
                            <div className="flex gap-1 mb-4 text-plato-accent">
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                                <Star size={16} fill="currentColor" />
                            </div>
                            <Quote className="text-slate-600 mb-4" size={40} />
                            <p className="text-slate-300 mb-6 italic leading-relaxed text-sm">"{t.content}"</p>
                            <div className="flex items-center gap-4 border-t border-slate-700 pt-4">
                                <img src={t.image} alt={t.name} className="w-10 h-10 rounded-full border border-slate-600" />
                                <div>
                                    <h4 className="font-bold text-sm text-white">{t.name}</h4>
                                    <p className="text-xs text-plato-accent uppercase tracking-wider font-semibold">{t.company}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;