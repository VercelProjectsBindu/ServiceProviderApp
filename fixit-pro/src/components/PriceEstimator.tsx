import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calculator, Clock, DollarSign, Zap, Droplets, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const services = [
  { id: "plumbing", label: "Plumbing", icon: Droplets, basePrice: 50 },
  { id: "electrical", label: "Electrical", icon: Zap, basePrice: 65 },
  { id: "emergency", label: "Emergency", icon: ShieldAlert, basePrice: 100 },
];

export function PriceEstimator() {
  const [selectedService, setSelectedService] = useState(services[0]);
  const [hours, setHours] = useState(1);

  const total = selectedService.basePrice * hours;

  return (
    <Card className="p-6 rounded-3xl border-neutral-200 shadow-xl bg-white">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
          <Calculator className="text-blue-600 w-6 h-6" />
        </div>
        <h3 className="text-xl font-bold text-neutral-900 tracking-tight">Price Estimator</h3>
      </div>

      <div className="flex flex-col gap-6">
        {/* Service Selection */}
        <div className="flex flex-col gap-2">
          <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Select Service</p>
          <div className="flex gap-2">
            {services.map((s) => {
              const Icon = s.icon;
              const isActive = selectedService.id === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedService(s)}
                  className={cn(
                    "flex-1 p-3 rounded-2xl border-2 transition-all flex flex-col items-center gap-1",
                    isActive ? "border-blue-600 bg-blue-50" : "border-neutral-100 bg-neutral-50 hover:border-neutral-200"
                  )}
                >
                  <Icon className={cn("w-5 h-5", isActive ? "text-blue-600" : "text-neutral-400")} />
                  <span className={cn("text-[10px] font-bold", isActive ? "text-blue-600" : "text-neutral-500")}>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Hours Selection */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Estimated Hours</p>
            <p className="text-lg font-black text-neutral-900">{hours} <span className="text-sm font-bold text-neutral-400">hrs</span></p>
          </div>
          <input 
            type="range" 
            min="1" 
            max="8" 
            step="0.5"
            value={hours}
            onChange={(e) => setHours(parseFloat(e.target.value))}
            className="w-full h-2 bg-neutral-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
        </div>

        {/* Total */}
        <div className="pt-4 border-t border-neutral-100 flex justify-between items-center">
          <div>
            <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Estimated Total</p>
            <p className="text-3xl font-black text-neutral-900">${total.toFixed(2)}</p>
          </div>
          <Badge className="bg-green-100 text-green-700 border-none px-3 py-1 text-xs font-bold">
            <DollarSign className="w-3 h-3 mr-1" /> Best Price
          </Badge>
        </div>
      </div>
    </Card>
  );
}
