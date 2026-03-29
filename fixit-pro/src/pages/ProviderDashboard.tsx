import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, CheckCircle2, Navigation, ChevronRight, BarChart3 } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function ProviderDashboard() {
  const [activeJobs, setActiveJobs] = useState<any[]>([]);

  useEffect(() => {
    fetch("/api/jobs")
      .then(res => res.json())
      .then(data => setActiveJobs(data.filter((j: any) => j.status !== "completed")));
  }, []);

  return (
    <div className="px-6 py-8 flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-neutral-900 tracking-tight">Pro Dashboard</h1>
          <p className="text-neutral-500 font-medium">You are currently <span className="text-green-600 font-bold">Online</span></p>
        </div>
        <div className="w-12 h-12 bg-neutral-900 rounded-2xl flex items-center justify-center">
          <BarChart3 className="text-white w-6 h-6" />
        </div>
      </div>

      {/* Heatmap Placeholder */}
      <section className="relative h-48 rounded-3xl overflow-hidden bg-neutral-100 border border-neutral-200">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80" 
            alt="Heatmap" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg border border-neutral-100 flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
            <span className="text-xs font-bold text-neutral-900 uppercase tracking-widest">High Demand in Mission District</span>
          </div>
        </div>
      </section>

      {/* Active Jobs */}
      <section className="flex flex-col gap-4">
        <h2 className="text-lg font-bold text-neutral-900 italic serif">Active Jobs</h2>
        <div className="flex flex-col gap-3">
          {activeJobs.map((job) => (
            <Card key={job.id} className="p-5 rounded-3xl border-neutral-200 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <Badge className="bg-blue-100 text-blue-700 border-none mb-2 uppercase text-[10px] font-black tracking-widest">
                    {job.status.replace("-", " ")}
                  </Badge>
                  <h3 className="text-xl font-bold text-neutral-900">{job.title}</h3>
                  <p className="text-sm text-neutral-400 font-medium">Customer: Alice Johnson</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black text-neutral-900">${job.price}</p>
                  <p className="text-xs text-neutral-400 font-bold">Est. 2h</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-neutral-50 rounded-2xl mb-4">
                <MapPin className="text-neutral-400 w-5 h-5" />
                <p className="text-sm font-medium text-neutral-600">123 Market St, San Francisco</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-12 rounded-xl font-bold border-neutral-200">
                  MESSAGE
                </Button>
                <Button className="h-12 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 flex gap-2">
                  <Navigation className="w-4 h-4" /> NAVIGATE
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Summary */}
      <section className="grid grid-cols-2 gap-4">
        <Card className="p-4 bg-neutral-900 text-white rounded-3xl border-none">
          <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Today's Earnings</p>
          <p className="text-2xl font-black">$245.00</p>
        </Card>
        <Card className="p-4 bg-white rounded-3xl border-neutral-200">
          <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Jobs Completed</p>
          <p className="text-2xl font-black text-neutral-900">12</p>
        </Card>
      </section>
    </div>
  );
}
