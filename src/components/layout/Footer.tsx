import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Coffee, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import qrImage from '../../pages/img/qr.jpg';


const Footer = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <footer className="bg-slate-900 text-slate-300 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 group mb-4">
              <div className="p-1.5 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-lg">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-semibold text-xl text-white tracking-tight">
                Aura<span className="text-primary-400">Tone</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm">
              Discover your perfect color palette with our premium AI-powered skin tone analysis tool. Elevate your style effortlessly.
            </p>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                Instagram
              </a>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                Twitter
              </a>
              <a href="#" className="text-sm text-slate-400 hover:text-white transition-colors">
                Facebook
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/upload" className="hover:text-primary-400 transition-colors">Analyze Now</Link></li>
              <li><Link to="/pricing" className="hover:text-primary-400 transition-colors">Pricing</Link></li>
              <li><a href="/#how-it-works" className="hover:text-primary-400 transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-medium mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-sm flex flex-col md:flex-row justify-between items-center text-slate-500">
          <p>&copy; {new Date().getFullYear()} AuraTone AI. All rights reserved.</p>
          <div className="flex flex-col md:flex-row items-center gap-4 mt-4 md:mt-0">
            <p>Built by <span className="text-white font-medium">Pan bunheng</span></p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-1.5 bg-amber-500/10 text-amber-500 rounded-full hover:bg-amber-500 hover:text-white transition-all text-xs font-bold uppercase tracking-wider border border-amber-500/20 shadow-sm"
            >
              <Coffee className="w-3.5 h-3.5" />
              <span>Buy me a coffee</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Buy Me A Coffee Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl max-w-sm w-full overflow-hidden border border-slate-200 dark:border-slate-800 relative"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-full transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="bg-amber-500 p-6 flex flex-col items-center justify-center text-white text-center">
                <Coffee className="w-12 h-12 mb-3 drop-shadow-md" />
                <h3 className="text-2xl font-bold mb-1">Buy me a coffee</h3>
                <p className="text-amber-100 text-sm">If you found this tool helpful, consider supporting the developer!</p>
              </div>

              <div className="p-8 flex flex-col items-center bg-slate-50 dark:bg-slate-900">
                <div className="bg-white p-3 rounded-2xl shadow-md border border-slate-200 dark:border-slate-700 w-48 h-48 mb-6">
                  <img src={qrImage} alt="Donation QR Code" className="w-full h-full object-contain rounded-xl" />
                </div>

                <p className="text-slate-500 dark:text-slate-400 text-sm text-center font-medium">
                  Scan the QR code to donate.<br />Thank you for your support! ❤️
                </p>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="mt-6 px-6 py-2.5 w-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 rounded-xl font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;
