import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, X, Download, RefreshCw, Glasses, Watch } from 'lucide-react';

const Result = () => {
  const { state } = useLocation();
  const userImage = state?.image || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop';

  const bestPalette = ['#F5E1C8', '#C98A3C', '#616F43', '#1A5F6E', '#0A2E40', '#B54921', '#8C3123', '#4A2F29'];
  const neutrals = ['#F4F0E6', '#C1B6A6', '#7B7155', '#4A4E54', '#3E2E28'];
  const avoid = ['#FFFFFF', '#B0B5BB', '#BA9DCD', '#D93B7A', '#0F2C6B'];

  const comparisons = [
    { best: { hex: '#556b2f', name: 'Olive Green' }, avoid: { hex: '#8c92ac', name: 'Cool Gray' } },
    { best: { hex: '#f5e1c8', name: 'Warm Beige' }, avoid: { hex: '#e6e6fa', name: 'Lavender' } },
    { best: { hex: '#b7410e', name: 'Rust Orange' }, avoid: { hex: '#ff69b4', name: 'Hot Pink' } },
    { best: { hex: '#008080', name: 'Teal Green' }, avoid: { hex: '#4169e1', name: 'Royal Blue' } },
  ];

  const ComparisonPair = ({ best, avoid }: { best: { hex: string, name: string }, avoid: { hex: string, name: string } }) => (
    <div className="group flex flex-col rounded-[2rem] p-2 bg-white dark:bg-[#111] shadow-sm border border-[#E5E0D8]/80 dark:border-white/10 hover:shadow-[0_12px_40px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_12px_40px_rgb(255,255,255,0.05)] hover:border-[#E5E0D8] dark:hover:border-white/20 transition-all duration-500 transform hover:-translate-y-1">
      {/* Header */}
      <div className="flex gap-2 mb-2 px-1 pt-1">
        <div className="w-1/2 bg-[#708060]/10 dark:bg-[#708060]/20 text-[#556b2f] dark:text-[#8ba85a] rounded-xl text-center py-2 text-[10px] md:text-[11px] font-bold tracking-[0.2em]">
          BEST
        </div>
        <div className="w-1/2 bg-[#D05C4D]/10 dark:bg-[#D05C4D]/20 text-[#B54921] dark:text-[#E2765A] rounded-xl text-center py-2 text-[10px] md:text-[11px] font-bold tracking-[0.2em]">
          AVOID
        </div>
      </div>
      
      {/* Images */}
      <div className="flex relative rounded-[1.25rem] overflow-hidden bg-black/5 dark:bg-black/40">
        {/* Best Image */}
        <div className="w-1/2 relative aspect-[3/4] border-r border-white/20 dark:border-white/5">
          <img src={userImage} alt="Best Color" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-x-0 bottom-0 h-[40%] mix-blend-color opacity-95" style={{ background: `linear-gradient(to top, ${best.hex} 0%, ${best.hex} 50%, transparent 100%)` }}></div>
          <div className="absolute inset-x-0 bottom-0 h-[40%] mix-blend-multiply opacity-50" style={{ background: `linear-gradient(to top, ${best.hex} 0%, ${best.hex} 50%, transparent 100%)` }}></div>
          <div className="absolute bottom-0 left-0 right-0 pt-8 pb-3 px-1 bg-gradient-to-t from-black/80 to-transparent">
             <p className="text-center text-white font-medium text-[9px] md:text-[11px] tracking-wider drop-shadow-md">{best.name}</p>
          </div>
        </div>
        {/* Avoid Image */}
        <div className="w-1/2 relative aspect-[3/4]">
          <img src={userImage} alt="Avoid Color" className="w-full h-full object-cover object-top" />
          <div className="absolute inset-x-0 bottom-0 h-[40%] mix-blend-color opacity-95" style={{ background: `linear-gradient(to top, ${avoid.hex} 0%, ${avoid.hex} 50%, transparent 100%)` }}></div>
          <div className="absolute inset-x-0 bottom-0 h-[40%] mix-blend-multiply opacity-50" style={{ background: `linear-gradient(to top, ${avoid.hex} 0%, ${avoid.hex} 50%, transparent 100%)` }}></div>
          <div className="absolute bottom-0 left-0 right-0 pt-8 pb-3 px-1 bg-gradient-to-t from-black/80 to-transparent">
             <p className="text-center text-white font-medium text-[9px] md:text-[11px] tracking-wider drop-shadow-md">{avoid.name}</p>
          </div>
        </div>
        
        {/* Center icon overlay */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center bg-white/90 dark:bg-black/90 backdrop-blur-sm p-1 rounded-full shadow-[0_4px_20px_rgb(0,0,0,0.15)] dark:shadow-black/50 z-20 group-hover:scale-110 transition-transform duration-500 border border-white dark:border-white/10">
          <div className="w-6 h-6 rounded-full bg-[#F8F6F0] dark:bg-[#1a1a1a] flex items-center justify-center text-[#5A5A50] dark:text-gray-400 text-[10px] font-serif italic">vs</div>
        </div>
      </div>
      
      {/* Footer Icons */}
      <div className="flex pt-3 pb-2">
        <div className="w-1/2 flex justify-center items-center">
          <div className="w-8 h-8 rounded-full bg-[#708060] flex items-center justify-center shadow-md shadow-[#708060]/20 group-hover:scale-110 transition-transform duration-300">
            <Check className="w-4 h-4 text-white" strokeWidth={3} />
          </div>
        </div>
        <div className="w-1/2 flex justify-center items-center">
          <div className="w-8 h-8 rounded-full bg-[#D05C4D] flex items-center justify-center shadow-md shadow-[#D05C4D]/20 group-hover:scale-110 transition-transform duration-300">
            <X className="w-4 h-4 text-white" strokeWidth={3} />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F2EFE9] dark:bg-[#050505] pt-24 pb-20 font-sans text-[#3d3d35] dark:text-white transition-colors duration-500">
      <div className="max-w-[1000px] mx-auto px-4 md:px-8">
        
        {/* Title */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight uppercase text-[#3d3d35] dark:text-white">
            Personal Color Analysis
          </h1>
        </motion.div>

        {/* Top Section: Portrait & Panels */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 mb-12">
          
          {/* Left: Portrait */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-[45%] relative rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)] border border-[#E5E0D8] dark:border-white/10"
          >
            <img src={userImage} alt="User Portrait" className="w-full h-full min-h-[450px] object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
               <div className="bg-white/95 dark:bg-[#111]/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl dark:shadow-black/50 flex items-center justify-between border border-white/20 dark:border-white/10">
                 <div>
                   <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5A5A50] dark:text-gray-400 mb-1">Color Season</p>
                   <p className="font-serif text-2xl md:text-3xl text-[#3d3d35] dark:text-white">Soft Autumn</p>
                 </div>
                 <div className="w-12 h-12 rounded-full border border-[#E5E0D8] dark:border-white/10 bg-[#F8F6F0] dark:bg-[#1a1a1a] flex items-center justify-center">
                   <div className="w-8 h-8 rounded-full" style={{ background: 'linear-gradient(135deg, #C98A3C 0%, #616F43 100%)' }}></div>
                 </div>
               </div>
            </div>
          </motion.div>

          {/* Right: Color Panels */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full md:w-[55%] flex flex-col gap-4"
          >
            {/* Best Colors */}
            <div className="bg-white dark:bg-[#111] rounded-[2rem] border border-[#E5E0D8] dark:border-white/10 p-6 shadow-sm hover:shadow-md dark:hover:shadow-[0_4px_20px_rgb(0,0,0,0.5)] transition-shadow">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-5">Best Colors</h3>
              <div className="flex flex-wrap gap-3">
                {bestPalette.map((hex, i) => (
                  <div key={i} className="group relative">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full shadow-inner border border-black/5 dark:border-white/5 cursor-pointer transform transition-transform group-hover:scale-110 group-hover:shadow-md" style={{ backgroundColor: hex }}></div>
                  </div>
                ))}
              </div>
            </div>

            {/* Neutrals & Avoid Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 bg-white dark:bg-[#111] rounded-[2rem] border border-[#E5E0D8] dark:border-white/10 p-6 shadow-sm hover:shadow-md dark:hover:shadow-[0_4px_20px_rgb(0,0,0,0.5)] transition-shadow">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-4">Neutrals</h3>
                <div className="flex flex-wrap gap-3">
                  {neutrals.map((hex, i) => (
                    <div key={i} className="w-10 h-10 md:w-12 md:h-12 rounded-full shadow-inner border border-black/5 dark:border-white/5" style={{ backgroundColor: hex }}></div>
                  ))}
                </div>
              </div>

              <div className="flex-1 bg-white dark:bg-[#111] rounded-[2rem] border border-[#E5E0D8] dark:border-white/10 p-6 shadow-sm hover:shadow-md dark:hover:shadow-[0_4px_20px_rgb(0,0,0,0.5)] transition-shadow">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-4">Avoid Colors</h3>
                <div className="flex flex-wrap gap-3">
                  {avoid.map((hex, i) => (
                    <div key={i} className="relative w-10 h-10 md:w-12 md:h-12 rounded-full shadow-inner border border-black/5 dark:border-white/5" style={{ backgroundColor: hex }}>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-white/40 dark:bg-black/40 rounded-full">
                        <X className="w-5 h-5 text-red-500/80" strokeWidth={3} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Metals & Accessories Row */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-[0.8] bg-white dark:bg-[#111] rounded-[2rem] border border-[#E5E0D8] dark:border-white/10 p-6 shadow-sm hover:shadow-md dark:hover:shadow-[0_4px_20px_rgb(0,0,0,0.5)] transition-shadow">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-4">Best Metals</h3>
                <div className="flex gap-4">
                  <div className="relative group">
                    <div className="w-12 h-12 rounded-full shadow-md border border-black/10 dark:border-white/5" style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #F3E5AB 40%, #AA8000 100%)' }}></div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-[#5A5A50] dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">Gold</span>
                  </div>
                  <div className="relative group">
                    <div className="w-12 h-12 rounded-full shadow-md border border-black/10 dark:border-white/5" style={{ background: 'linear-gradient(135deg, #B76E79 0%, #E0BFB8 40%, #C07C88 100%)' }}></div>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-[#5A5A50] dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Rose Gold</span>
                  </div>
                </div>
              </div>
              <div className="flex-[1.2] bg-white dark:bg-[#111] rounded-[2rem] border border-[#E5E0D8] dark:border-white/10 p-6 shadow-sm hover:shadow-md dark:hover:shadow-[0_4px_20px_rgb(0,0,0,0.5)] transition-shadow">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-4">Best Accessories</h3>
                <div className="flex items-center gap-6 text-[#5c4a3d] dark:text-gray-300">
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-[#F8F6F0] dark:bg-[#1a1a1a] flex items-center justify-center text-[#708060]">
                      <Glasses className="w-6 h-6" />
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-full bg-[#F8F6F0] dark:bg-[#1a1a1a] flex items-center justify-center text-[#708060]">
                      <Watch className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Color Comparisons Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-xl md:text-2xl font-serif text-[#3d3d35] dark:text-white">
              Color Comparisons
            </h2>
            <div className="h-px bg-[#E5E0D8] dark:bg-white/10 flex-1"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
            {comparisons.map((comp, idx) => (
              <ComparisonPair key={idx} best={comp.best} avoid={comp.avoid} />
            ))}
          </div>
        </motion.div>

        {/* Bottom Metrics Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-0 bg-white dark:bg-[#111] rounded-[2rem] border border-[#E5E0D8] dark:border-white/10 shadow-sm overflow-hidden"
        >
          {/* Undertone */}
          <div className="p-8 md:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#E5E0D8] dark:border-white/10 relative hover:bg-[#F8F6F0]/50 dark:hover:bg-[#1a1a1a]/50 transition-colors">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-8">Undertone</h4>
            <div className="w-full max-w-[220px] h-2.5 rounded-full bg-gradient-to-r from-[#D9A05B] via-[#E2C4A3] to-[#A8B5C2] relative shadow-inner">
              <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-6 h-6 bg-white dark:bg-[#111] border-[5px] border-[#D9A05B] rounded-full shadow-md transition-transform hover:scale-110"></div>
            </div>
            <div className="w-full max-w-[220px] flex justify-between mt-4 text-[10px] font-bold text-[#5A5A50] dark:text-gray-400 uppercase tracking-widest">
              <span>Warm</span>
              <span>Cool</span>
            </div>
          </div>

          {/* Contrast */}
          <div className="p-8 md:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#E5E0D8] dark:border-white/10 relative hover:bg-[#F8F6F0]/50 dark:hover:bg-[#1a1a1a]/50 transition-colors">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-8">Contrast</h4>
            <div className="flex gap-6 items-end">
              <div className="flex flex-col items-center opacity-30 grayscale transition-all hover:opacity-100 hover:grayscale-0">
                <div className="w-10 h-10 rounded-full border border-[#3d3d35] dark:border-gray-400 flex items-center justify-center mb-3">
                  <div className="w-4 h-4 bg-[#3d3d35] dark:bg-gray-400 rounded-full"></div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A50] dark:text-gray-400">Low</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full border-2 border-[#3d3d35] dark:border-white flex items-center justify-center mb-3 shadow-sm bg-[#F8F6F0] dark:bg-[#1a1a1a]">
                  <div className="w-7 h-7 bg-[#3d3d35] dark:bg-white rounded-full shadow-sm"></div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#3d3d35] dark:text-white">Medium</span>
              </div>
              <div className="flex flex-col items-center opacity-30 grayscale transition-all hover:opacity-100 hover:grayscale-0">
                <div className="w-10 h-10 rounded-full border border-[#3d3d35] dark:border-gray-400 flex items-center justify-center mb-3">
                  <div className="w-8 h-8 bg-[#3d3d35] dark:bg-gray-400 rounded-full"></div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A50] dark:text-gray-400">High</span>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="p-8 md:p-10 flex flex-col items-center justify-center relative hover:bg-[#F8F6F0]/50 dark:hover:bg-[#1a1a1a]/50 transition-colors">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#8C857B] dark:text-gray-400 mb-8">Features</h4>
            <div className="flex gap-5">
              <div className="group relative">
                <div className="w-14 h-14 rounded-full bg-[#3D2314] shadow-inner border border-black/10 dark:border-white/5 overflow-hidden flex items-center justify-center hover:shadow-md dark:hover:shadow-black/50 transition-shadow">
                  <div className="w-7 h-3.5 border-y-2 border-white/20 rounded-full flex items-center justify-center"><div className="w-2.5 h-2.5 bg-[#1a110a] rounded-full"></div></div>
                </div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-[#5A5A50] dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">Eyes</span>
              </div>
              <div className="group relative">
                <div className="w-14 h-14 rounded-full bg-[#2B1B17] shadow-inner border border-black/10 dark:border-white/5 hover:shadow-md dark:hover:shadow-black/50 transition-shadow"></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-[#5A5A50] dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">Hair</span>
              </div>
              <div className="group relative">
                <div className="w-14 h-14 rounded-full bg-[#D4A373] shadow-inner border border-black/10 dark:border-white/5 hover:shadow-md dark:hover:shadow-black/50 transition-shadow"></div>
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-medium text-[#5A5A50] dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">Skin</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto"
        >
          <button className="w-full inline-flex justify-center items-center px-8 py-4 bg-[#3d3d35] dark:bg-white text-white dark:text-[#0a0a0a] rounded-full font-bold text-xs tracking-widest uppercase shadow-[0_8px_20px_rgb(61,61,53,0.3)] dark:shadow-[0_8px_20px_rgb(255,255,255,0.1)] hover:bg-[#2a2a24] dark:hover:bg-gray-100 hover:shadow-[0_10px_25px_rgb(61,61,53,0.4)] dark:hover:shadow-[0_10px_25px_rgb(255,255,255,0.2)] transition-all group">
            <Download className="w-4 h-4 mr-3 group-hover:-translate-y-0.5 transition-transform" />
            Download Board
          </button>
          
          <Link to="/upload" className="w-full inline-flex justify-center items-center px-8 py-4 bg-white dark:bg-[#111] text-[#3d3d35] dark:text-white border border-[#E5E0D8] dark:border-white/10 rounded-full font-bold text-xs tracking-widest uppercase shadow-sm hover:shadow-md hover:bg-[#F8F6F0] dark:hover:bg-[#1a1a1a] transition-all group">
            <RefreshCw className="w-4 h-4 mr-3 group-hover:rotate-180 transition-transform duration-500" />
            New Photo
          </Link>
        </motion.div>

      </div>
    </div>
  );
};

export default Result;
