import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      description: "Essential analysis for individuals exploring their color journey.",
      features: [
        "Single photo analysis",
        "Basic color palette (8 colors)",
        "Undertone detection",
        "Mobile access",
      ],
      cta: "Start Free",
      icon: <Zap className="w-6 h-6 text-slate-400" />,
      popular: false,
      color: "slate"
    },
    {
      name: "Pro",
      price: "$19",
      description: "Comprehensive styling tools for fashion enthusiasts and professionals.",
      features: [
        "Unlimited photo analyses",
        "Full seasonal palette (48+ colors)",
        "Makeup & accessory matching",
        "Metal & contrast analysis",
        "High-resolution PDF report",
        "Priority AI processing"
      ],
      cta: "Go Pro",
      icon: <Sparkles className="w-6 h-6 text-primary-500" />,
      popular: true,
      color: "primary"
    },
    {
      name: "Expert",
      price: "$49",
      description: "The ultimate toolkit for personal stylists and luxury wardrobes.",
      features: [
        "Everything in Pro",
        "Face shape analysis",
        "Hairstyle & hair color guide",
        "Personalized shopping list",
        "1-on-1 expert consultation",
        "Lifetime palette updates"
      ],
      cta: "Get Expert",
      icon: <Crown className="w-6 h-6 text-amber-500" />,
      popular: false,
      color: "amber"
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-[#fafafa] dark:bg-[#050505] min-h-screen transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-display font-medium tracking-tight text-slate-900 dark:text-white mb-6">
            Choose Your <span className="text-gradient dark:text-gradient-gold font-semibold">Style Strategy</span>
          </h1>
          <p className="text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">
            From basic discovery to expert mastery, select the plan that fits your personal color evolution.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col rounded-3xl p-8 transition-all duration-500 group
                ${plan.popular 
                  ? 'bg-white dark:bg-[#0a0a0a] ring-2 ring-primary-500 premium-shadow-dark dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-10 scale-105' 
                  : 'bg-white/50 dark:bg-[#0f0f0f]/50 border border-black/5 dark:border-white/10 hover:bg-white dark:hover:bg-[#111] hover:scale-[1.02]'}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-lg">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 duration-500
                  ${plan.color === 'primary' ? 'bg-primary-50 dark:bg-primary-900/20' : 
                    plan.color === 'amber' ? 'bg-amber-50 dark:bg-amber-900/20' : 
                    'bg-slate-100 dark:bg-slate-800'}`}>
                  {plan.icon}
                </div>
                <h3 className="text-2xl font-display font-semibold text-slate-900 dark:text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-bold text-slate-900 dark:text-white">{plan.price}</span>
                  {plan.price !== "$0" && <span className="text-slate-500 dark:text-slate-400">/one-time</span>}
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-3">
                    <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center
                      ${plan.popular ? 'bg-primary-500/10 text-primary-500' : 'bg-slate-100 dark:bg-slate-800 text-slate-400'}`}>
                      <Check className="w-3 h-3" strokeWidth={4} />
                    </div>
                    <span className="text-slate-600 dark:text-slate-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to="/upload"
                className={`w-full py-4 rounded-2xl font-semibold text-center transition-all duration-300 flex items-center justify-center gap-2 group/btn
                  ${plan.popular 
                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-lg shadow-primary-600/20' 
                    : 'bg-slate-100 dark:bg-white/5 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-white/10'}`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-20 text-center"
        >
          <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">Trusted by 10,000+ style enthusiasts worldwide</p>
          <div className="flex justify-center items-center gap-8 grayscale opacity-40 dark:invert">
            <span className="font-display font-bold text-xl tracking-tighter">ELLE</span>
            <span className="font-display font-bold text-xl tracking-tight">GQ</span>
            <span className="font-display font-bold text-xl tracking-widest">VOGUE</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;
