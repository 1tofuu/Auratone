import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, Image as ImageIcon, X, ShieldCheck, Sun, Camera, Ban, ArrowRight } from 'lucide-react';

const Upload = () => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    // Check if it's an image
    if (!file.type.match('image.*')) {
      alert('Please upload an image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleAnalyze = () => {
    if (selectedImage) {
      navigate('/analyzing', { state: { image: selectedImage } });
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#fafafa] dark:bg-[#050505] transition-colors duration-500 flex items-center justify-center">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern dark:bg-grid-pattern-dark opacity-30 dark:opacity-10 pointer-events-none [mask-image:linear-gradient(to_bottom,white,transparent)]"></div>
      
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-display font-medium tracking-tight text-slate-900 dark:text-white mb-4">
            Upload Your Photo
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            Our AI needs a clear, natural photo to mathematically determine your exact seasonal color palette.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Upload Area */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 w-full"
          >
            <div className="glass dark:glass-dark premium-shadow dark:shadow-none border border-black/5 dark:border-white/10 rounded-3xl p-6 md:p-8 relative bg-white/50 dark:bg-[#0a0a0a]/80">
              
              <AnimatePresence mode="wait">
                {!selectedImage ? (
                  <motion.div
                    key="upload-area"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div 
                      className={`relative flex flex-col items-center justify-center w-full h-[400px] border-2 border-dashed rounded-2xl transition-all duration-300 ease-in-out cursor-pointer overflow-hidden group
                        ${dragActive ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/20' : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-[#111] hover:bg-slate-100 dark:hover:bg-[#151515]'}`}
                      onDragEnter={handleDrag}
                      onDragLeave={handleDrag}
                      onDragOver={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => inputRef.current?.click()}
                    >
                      <input 
                        ref={inputRef}
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={handleChange}
                      />
                      
                      <div className="p-4 bg-white dark:bg-slate-800 rounded-full shadow-sm mb-4 group-hover:scale-110 group-hover:shadow-md transition-all duration-300 border border-slate-100 dark:border-slate-700">
                        <UploadCloud className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                      </div>
                      
                      <p className="text-xl font-medium text-slate-700 dark:text-slate-200 mb-2">
                        Click or drag photo here
                      </p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        Supports JPG, PNG, HEIC (Max 10MB)
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="preview-area"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-[400px] rounded-2xl overflow-hidden group border border-slate-200 dark:border-slate-800 bg-black"
                  >
                    <img 
                      src={selectedImage} 
                      alt="Preview" 
                      className="w-full h-full object-contain"
                    />
                    
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                      <button 
                        onClick={() => setSelectedImage(null)}
                        className="px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-full font-medium backdrop-blur-md transition-colors flex items-center border border-white/20"
                      >
                        <X className="w-4 h-4 mr-2" />
                        Remove Photo
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-8 flex justify-end">
                <button 
                  onClick={handleAnalyze}
                  disabled={!selectedImage}
                  className={`inline-flex justify-center items-center px-8 py-4 rounded-full font-medium text-lg transition-all duration-300 w-full sm:w-auto
                    ${selectedImage 
                      ? 'bg-[#0a0a0a] dark:bg-white text-white dark:text-[#0a0a0a] hover:scale-[1.02] premium-shadow-dark dark:shadow-none border border-white/10 dark:border-transparent' 
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed border border-transparent'}`}
                >
                  Analyze My Colors
                  <ArrowRight className={`w-5 h-5 ml-2 ${selectedImage ? 'group-hover:translate-x-1 transition-transform' : ''}`} />
                </button>
              </div>
            </div>
            
            <div className="mt-6 flex items-center justify-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-green-500" />
              <span>Your photo is 100% private. It is processed securely and never stored.</span>
            </div>
          </motion.div>

          {/* Tips Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass dark:glass-dark premium-shadow dark:shadow-none border border-black/5 dark:border-white/10 rounded-3xl p-6 md:p-8 bg-white/50 dark:bg-[#0a0a0a]/80">
              <h3 className="text-xl font-display font-semibold text-slate-900 dark:text-white mb-6 flex items-center">
                <ImageIcon className="w-5 h-5 mr-3 text-primary-500" />
                Tips for the Best Results
              </h3>
              
              <ul className="space-y-6">
                {[
                  {
                    icon: <Sun className="w-5 h-5 text-amber-500" />,
                    title: "Use Natural Lighting",
                    desc: "Face a window with indirect sunlight. Avoid harsh shadows or yellow indoor lights."
                  },
                  {
                    icon: <Camera className="w-5 h-5 text-blue-500" />,
                    title: "Face the Camera Directly",
                    desc: "Ensure your face and neck are fully visible. Pull your hair back if possible."
                  },
                  {
                    icon: <Ban className="w-5 h-5 text-red-500" />,
                    title: "No Makeup or Filters",
                    desc: "We need your natural skin tone, lip color, and eye contrast for accurate analysis."
                  }
                ].map((tip, idx) => (
                  <li key={idx} className="flex">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        {tip.icon}
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-base font-semibold text-slate-900 dark:text-white">{tip.title}</h4>
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{tip.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="glass-panel dark:bg-[#111] border border-primary-100 dark:border-primary-900/50 rounded-3xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-400/20 dark:bg-primary-600/20 rounded-full blur-3xl group-hover:bg-primary-400/30 transition-colors"></div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 relative z-10">Why it matters?</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed relative z-10">
                The AI relies on pixel-perfect color sampling. Shadows, makeup, or warm indoor lighting can trick the algorithm into assigning you the wrong season, resulting in inaccurate color recommendations.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Upload;
