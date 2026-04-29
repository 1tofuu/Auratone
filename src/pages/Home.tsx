import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UploadCloud, Sparkles, Camera, Palette, ArrowRight, CheckCircle2 } from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 100, damping: 20 } }
  };

  return (
    <div className="bg-[#fafafa] dark:bg-[#050505] min-h-screen text-slate-900 dark:text-slate-50 transition-colors duration-500 selection:bg-slate-200 dark:selection:bg-slate-800 selection:text-black dark:selection:text-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-40 dark:opacity-20 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-primary-200/40 via-indigo-200/20 to-transparent dark:from-primary-600/10 dark:via-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center max-w-4xl mx-auto flex flex-col items-center"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-white/60 dark:bg-white/5 backdrop-blur-md border border-black/5 dark:border-white/10 px-4 py-2 rounded-full mb-8 shadow-sm">
              <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-400" />
              <span className="text-xs font-semibold uppercase tracking-widest text-slate-600 dark:text-slate-300">The New Standard in Style</span>
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-display font-medium mb-6 leading-[1.05] tracking-tighter text-slate-900 dark:text-white">
              Your Perfect Palette, <br />
              <span className="text-gradient dark:text-gradient-gold font-semibold">Decoded by AI.</span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 mb-10 max-w-2xl leading-relaxed tracking-tight">
              Upload a single photo and our vision model will mathematically determine your exact seasonal color profile in seconds.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 items-center">
              <Link to="/upload" className="inline-flex justify-center items-center px-8 py-4 bg-[#0a0a0a] dark:bg-white text-white dark:text-[#0a0a0a] rounded-full font-medium text-lg hover:scale-[1.02] transition-transform duration-300 premium-shadow-dark dark:shadow-none group border border-white/10 dark:border-transparent w-full sm:w-auto">
                Get Your Analysis
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#how-it-works" className="inline-flex justify-center items-center px-8 py-4 bg-white dark:bg-white/5 text-slate-700 dark:text-slate-200 rounded-full font-medium text-lg border border-black/5 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/10 transition-colors premium-shadow dark:shadow-none w-full sm:w-auto">
                View Sample Report
              </a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, type: 'spring', stiffness: 50 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            {/* Minimalist Device/App UI Showcase */}
            <div className="rounded-3xl overflow-hidden glass dark:glass-dark premium-shadow dark:shadow-none border border-white/80 dark:border-white/10 p-2 md:p-4 bg-white/30 dark:bg-black/30">
              <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#0a0a0a] relative aspect-[16/9] md:aspect-[21/9]">
                <img 
                  src="https://images.unsplash.com/photo-1600096194534-95cf5ece04cf?q=80&w=2000&auto=format&fit=crop" 
                  alt="App Interface" 
                  className="w-full h-full object-cover object-center opacity-90 dark:opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0a0a0a] via-white/50 dark:via-[#0a0a0a]/50 to-transparent"></div>
                
                {/* Floating UI Elements over the hero image */}
                <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 glass-panel dark:glass-dark premium-shadow rounded-2xl p-6 border border-white/60 dark:border-white/10 bg-white/60 dark:bg-black/60 backdrop-blur-xl flex flex-col md:flex-row items-start md:items-center gap-6 max-w-sm md:max-w-lg transition-transform hover:scale-[1.02] duration-500">
                  <div className="flex-shrink-0">
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Result</p>
                    <p className="text-2xl font-display font-bold text-slate-900 dark:text-white tracking-tight">Deep Autumn</p>
                  </div>
                  <div className="h-px w-full md:h-12 md:w-px bg-slate-200 dark:bg-slate-700"></div>
                  <div className="flex space-x-3">
                    {['#8C3A3A', '#D4A373', '#4A5D23', '#E9C46A'].map((color, i) => (
                      <div key={i} className="group relative">
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-full shadow-sm ring-1 ring-black/5 dark:ring-white/10" style={{ backgroundColor: color }}></div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-10 border-y border-slate-200/50 dark:border-slate-800/50 bg-white/50 dark:bg-black/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-medium text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-6">Trusted by stylists and professionals at</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 dark:opacity-30 grayscale dark:invert">
            <span className="font-display font-bold text-2xl tracking-tighter">VOGUE</span>
            <span className="font-display font-bold text-2xl tracking-tight">GQ</span>
            <span className="font-display font-bold text-2xl tracking-widest">ELLE</span>
            <span className="font-display font-bold text-2xl tracking-tighter">Harper's</span>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-32 bg-[#fafafa] dark:bg-[#050505] relative transition-colors duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-medium mb-6 tracking-tight dark:text-white">Flawless analysis in seconds.</h2>
            <p className="text-xl text-slate-500 dark:text-slate-400 tracking-tight">Our proprietary pipeline combines computer vision and color theory to deliver results previously only available through high-end consultations.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Camera className="w-6 h-6 text-slate-800 dark:text-slate-200" />,
                title: "Capture",
                desc: "Upload a makeup-free selfie in natural light. We process your image entirely locally for maximum privacy."
              },
              {
                icon: <UploadCloud className="w-6 h-6 text-slate-800 dark:text-slate-200" />,
                title: "Compute",
                desc: "Our neural network maps 120 facial points, sampling skin undertones, hair hue, and eye contrast."
              },
              {
                icon: <Palette className="w-6 h-6 text-slate-800 dark:text-slate-200" />,
                title: "Curate",
                desc: "Receive your definitive season, complete with HEX codes for wardrobe and cosmetic matching."
              }
            ].map((step, idx) => (
              <div key={idx} className="group bg-white dark:bg-[#0f0f0f] rounded-3xl p-8 premium-shadow dark:shadow-none border border-black/5 dark:border-white/10 hover:border-black/10 dark:hover:border-white/20 transition-all duration-300 hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-display font-medium mb-4 tracking-tight dark:text-white">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 bg-[#0a0a0a] text-white relative overflow-hidden transition-colors duration-500">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-20 pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-bl from-indigo-500/20 via-primary-500/10 to-transparent rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full mb-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-300">Precision Engineered</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-medium mb-8 leading-[1.1] tracking-tighter text-white">
                End the guesswork. <br />
                <span className="text-slate-400">Own your aesthetic.</span>
              </h2>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed font-light tracking-tight">
                Wearing suboptimal colors actively drains your appearance. Our tool provides the definitive blueprint to your personal color harmony.
              </p>
              
              <div className="space-y-6">
                {[
                  "Discover your unique seasonal color profile",
                  "Get exact HEX codes for clothing and makeup",
                  "Avoid expensive shopping mistakes",
                  "Build a cohesive, mix-and-match capsule wardrobe"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center group">
                    <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-4 group-hover:bg-white/10 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-slate-300" />
                    </div>
                    <span className="text-slate-300 tracking-tight text-lg">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative h-[600px] w-full rounded-3xl overflow-hidden glass-dark premium-shadow-dark border border-white/10 group">
              <img 
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop" 
                alt="Style" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
              
              <div className="absolute bottom-0 left-0 w-full p-8">
                <div className="glass-dark border border-white/10 rounded-2xl p-6 backdrop-blur-2xl">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-sm text-slate-400 uppercase tracking-widest mb-2">Accuracy Metric</p>
                      <p className="font-display text-5xl font-medium tracking-tighter text-white">98.4%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 text-sm">vs Professional</p>
                      <p className="text-slate-400 text-sm">Consultants</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden bg-white dark:bg-[#050505] border-t border-slate-200/50 dark:border-white/5 transition-colors duration-500">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-50/50 dark:to-white/5 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-5xl md:text-7xl font-display font-medium mb-8 tracking-tighter dark:text-white">Ready to glow?</h2>
          <p className="text-2xl text-slate-500 dark:text-slate-400 mb-12 tracking-tight">
            Join the vanguard of those who have perfectly optimized their personal style.
          </p>
          <Link to="/upload" className="inline-flex justify-center items-center px-10 py-5 bg-[#0a0a0a] dark:bg-white text-white dark:text-[#0a0a0a] rounded-full font-medium text-xl premium-shadow-dark dark:shadow-none hover:scale-[1.02] transition-transform duration-300 border border-white/10 dark:border-transparent group">
            Start Your Analysis
            <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
