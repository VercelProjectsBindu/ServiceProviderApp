import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Settings, CreditCard, History, ShieldCheck, LogOut, ChevronRight, Star } from "lucide-react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export function ProfilePage() {
  const menuItems = [
    { icon: History, label: "Job History", sub: "View your past repairs" },
    { icon: CreditCard, label: "Payment Methods", sub: "Manage your cards" },
    { icon: ShieldCheck, label: "Safety & Privacy", sub: "Security settings" },
    { icon: Settings, label: "App Settings", sub: "Notifications, theme" },
  ];

  return (
    <div className="px-6 py-8 flex flex-col gap-8">
      {/* Profile Header */}
      <section className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl overflow-hidden bg-neutral-100">
            <img 
              src="https://i.pravatar.cc/150?u=u1" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full border-4 border-white flex items-center justify-center">
            <Star className="text-white w-5 h-5 fill-current" />
          </div>
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-black text-neutral-900 tracking-tight">Fazle Rabbi</h1>
          <p className="text-neutral-500 font-medium">Premium Member since 2024</p>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-3 gap-4">
        {[
          { label: "Jobs", value: "42" },
          { label: "Saved", value: "$1.2k" },
          { label: "Rating", value: "5.0" },
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center p-3 bg-white rounded-2xl border border-neutral-100 shadow-sm">
            <p className="text-lg font-black text-neutral-900">{stat.value}</p>
            <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Menu */}
      <section className="flex flex-col gap-3">
        <Link to="/provider" className="flex items-center gap-4 p-4 bg-blue-600 rounded-3xl border border-blue-500 shadow-md hover:bg-blue-700 transition-colors text-left text-white">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="text-white w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="font-bold">Switch to Provider Mode</p>
            <p className="text-xs text-blue-100 font-medium">Earn money by helping neighbors</p>
          </div>
          <ChevronRight className="text-blue-200 w-5 h-5" />
        </Link>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className="flex items-center gap-4 p-4 bg-white rounded-3xl border border-neutral-100 shadow-sm hover:bg-neutral-50 transition-colors text-left"
            >
              <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center">
                <Icon className="text-neutral-600 w-6 h-6" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-neutral-900">{item.label}</p>
                <p className="text-xs text-neutral-400 font-medium">{item.sub}</p>
              </div>
              <ChevronRight className="text-neutral-300 w-5 h-5" />
            </button>
          );
        })}
      </section>

      {/* Logout */}
      <Button variant="ghost" className="h-14 rounded-3xl text-red-500 font-bold hover:bg-red-50 hover:text-red-600">
        <LogOut className="mr-2 w-5 h-5" /> LOG OUT
      </Button>
    </div>
  );
}
