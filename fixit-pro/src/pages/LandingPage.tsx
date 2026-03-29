import React from "react";
import { Search, Zap, Droplets, ShieldAlert, ChevronRight, Star, Clock, MapPin, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { PriceEstimator } from "../components/PriceEstimator";

const categories = [
  { icon: Zap, label: "Electrician", color: "from-amber-400 to-orange-500", text: "text-orange-700", bg: "bg-orange-50" },
  { icon: Droplets, label: "Plumber", color: "from-cyan-400 to-blue-500", text: "text-blue-700", bg: "bg-blue-50" },
  { icon: ShieldAlert, label: "Emergency", color: "from-rose-400 to-red-500", text: "text-red-700", bg: "bg-red-50" },
];

const containerVariants: any = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: any = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
};

export function LandingPage() {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="flex flex-col gap-10 px-4 py-8 pb-24 bg-gradient-to-b from-neutral-50 to-neutral-100 min-h-screen"
    >
      {/* Hero Section */}
      <motion.section variants={itemVariants} className="relative h-[280px] rounded-[32px] overflow-hidden shadow-2xl group">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-900/60 to-transparent" />
        </div>
        
        <div className="relative z-10 flex flex-col justify-end h-full p-8 pb-10 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge variant="secondary" className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border-white/10 mb-3 text-xs tracking-widest uppercase font-bold px-3 py-1">
              Top Rated Service
            </Badge>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-[1.1] tracking-tight">
              What do you need <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">fixed today?</span>
            </h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="relative flex items-center group/search"
          >
            <div className="absolute inset-x-0 -bottom-2 h-4 bg-white/5 blur-xl rounded-full" />
            <div className="relative flex-1 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl p-1.5 flex items-center shadow-inner hover:bg-white/20 transition-all duration-300">
              <div className="pl-4 pr-3">
                <Search className="text-white/70 w-5 h-5" />
              </div>
              <Input 
                placeholder="Find a plumber, electrician..." 
                className="h-12 bg-transparent border-none text-white placeholder:text-white/50 focus-visible:ring-0 text-base shadow-none px-0"
              />
              <button className="h-10 w-10 flex items-center justify-center bg-blue-500 rounded-xl shadow-lg hover:bg-blue-400 transition-colors ml-2">
                <ArrowRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Trust Bar */}
      <motion.section variants={itemVariants} className="relative z-20 -mt-6">
        <div className="mx-6 bg-white/80 backdrop-blur-xl rounded-2xl p-4 border border-neutral-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative w-3 h-3 flex items-center justify-center">
              <div className="absolute inset-0 bg-emerald-500 rounded-full animate-ping opacity-50" />
              <div className="relative bg-emerald-500 w-2 h-2 rounded-full" />
            </div>
            <p className="text-sm text-neutral-600 font-medium">
              <strong className="text-neutral-900 font-bold">24 Pros</strong> active nearby
            </p>
          </div>
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" className="w-8 h-8 rounded-full border-2 border-white object-cover shadow-sm" />
            ))}
          </div>
        </div>
      </motion.section>

      {/* Quick Actions */}
      <motion.section variants={itemVariants} className="flex justify-between gap-4">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.button
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              key={cat.label}
              className="group flex flex-col items-center gap-3 flex-1"
            >
              <div className={cn("relative w-20 h-20 rounded-3xl flex items-center justify-center overflow-hidden shadow-sm transition-all duration-300 group-hover:shadow-md", cat.bg)}>
                <div className={cn("absolute inset-0 opacity-10 bg-gradient-to-br", cat.color)} />
                <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px]" />
                <Icon className={cn("w-8 h-8 relative z-10", cat.text)} strokeWidth={1.5} />
              </div>
              <span className="text-sm font-bold text-neutral-800 tracking-tight">{cat.label}</span>
            </motion.button>
          );
        })}
      </motion.section>

      {/* Price Estimator Section */}
      <motion.section variants={itemVariants} className="flex flex-col gap-5">
        <div className="flex items-end justify-between px-2">
          <h2 className="text-2xl font-black text-neutral-900 tracking-tight">Quick Estimate</h2>
          <div className="text-blue-600 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div className="rounded-[28px] bg-white border border-neutral-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden">
          <PriceEstimator />
        </div>
      </motion.section>

      {/* Nearby Pros */}
      <motion.section variants={itemVariants} className="flex flex-col gap-6">
        <div className="flex items-center justify-between px-2">
          <div>
            <h2 className="text-2xl font-black text-neutral-900 tracking-tight">Top Rated Pros</h2>
            <p className="text-neutral-500 font-medium text-sm mt-1">Available for instant booking</p>
          </div>
          <Link to="/discovery" className="text-blue-600 text-sm font-bold bg-blue-50 px-4 py-2 rounded-full hover:bg-blue-100 transition-colors">
            See All
          </Link>
        </div>
        
        <div className="flex flex-col gap-4">
          {[1, 2].map((i) => (
            <motion.div key={i} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
              <Card className="p-4 rounded-[28px] border-none bg-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all cursor-pointer overflow-hidden relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-[100px] opacity-50 pointer-events-none" />
                
                <div className="flex gap-5 relative z-10">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-sm relative group shrink-0">
                    <img 
                      src={`https://i.pravatar.cc/300?u=${i+5}`} 
                      alt="Pro" 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-1.5 left-1.5 right-1.5">
                      <Badge className="w-full justify-center bg-white/90 text-neutral-900 backdrop-blur-md border-none font-bold shadow-sm">
                        <Star className="w-3 h-3 text-amber-400 mr-1 fill-amber-400" />
                        4.{9-i}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg font-black text-neutral-900">
                          {i === 1 ? 'Michael Chen' : 'Sarah Jenkins'}
                        </h3>
                        <div className="bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide">
                          ${65 + i*15}/hr
                        </div>
                      </div>
                      <p className="text-blue-600 text-sm font-bold mt-1">Master Plumber</p>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs font-semibold text-neutral-500">
                      <div className="flex items-center gap-1.5 bg-neutral-50 px-2 py-1.5 rounded-lg">
                        <Clock className="w-3.5 h-3.5 text-neutral-400" />
                        <span>Avail. today</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-neutral-50 px-2 py-1.5 rounded-lg">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400" />
                        <span>0.{7 + i} mi</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

    </motion.div>
  );
}


