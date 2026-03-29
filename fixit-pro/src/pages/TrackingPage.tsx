import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import Map, { Marker } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Phone, MessageSquare, Navigation, CheckCircle2, Clock, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const MAPBOX_TOKEN = "pk.eyJ1IjoiYWlzdHVkaW8iLCJhIjoiY2x1eGZ4Z3Z4MGZ4ZzJpcGZ4Z3Z4MGZ4CJ9.x_x_x_x_x_x_x_x_x_x_x";

const steps = [
  { id: "request-received", label: "Request Received" },
  { id: "pro-en-route", label: "Pro En Route" },
  { id: "work-in-progress", label: "Work in Progress" },
  { id: "completed", label: "Completed" },
];

export function TrackingPage() {
  const [proLocation, setProLocation] = useState({ lat: 37.7749, lng: -122.4194 });
  const [status, setStatus] = useState("pro-en-route");

  useEffect(() => {
    const socket = io();
    socket.emit("track-pro", "1");
    socket.on("pro-location", (data) => {
      setProLocation({ lat: data.lat, lng: data.lng });
    });
    return () => { socket.disconnect(); };
  }, []);

  const currentStepIndex = steps.findIndex(s => s.id === status);

  return (
    <div className="relative h-full w-full flex flex-col">
      <div className="flex-1 relative">
        <Map
          initialViewState={{
            latitude: 37.7749,
            longitude: -122.4194,
            zoom: 14
          }}
          style={{ width: "100%", height: "100%" }}
          mapStyle="mapbox://styles/mapbox/light-v11"
          mapboxAccessToken={MAPBOX_TOKEN}
        >
          <Marker latitude={proLocation.lat} longitude={proLocation.lng}>
            <div className="w-12 h-12 bg-blue-600 rounded-2xl shadow-xl flex items-center justify-center border-2 border-white">
              <Navigation className="text-white w-6 h-6 rotate-45" />
            </div>
          </Marker>
          <Marker latitude={37.7749} longitude={-122.4194}>
            <div className="w-10 h-10 bg-neutral-900 rounded-full shadow-xl flex items-center justify-center border-2 border-white">
              <MapPin className="text-white w-5 h-5" />
            </div>
          </Marker>
        </Map>

        {/* Status Overlay */}
        <div className="absolute top-6 left-6 right-6">
          <Card className="p-4 bg-white/95 backdrop-blur border-none shadow-xl rounded-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-green-600 w-6 h-6" />
              </div>
              <div>
                <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Current Status</p>
                <p className="text-lg font-bold text-neutral-900">{steps[currentStepIndex]?.label}</p>
              </div>
            </div>
            
            {/* Stepper */}
            <div className="flex justify-between relative px-2">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-neutral-100 -translate-y-1/2 z-0" />
              {steps.map((step, idx) => {
                const isCompleted = idx < currentStepIndex;
                const isCurrent = idx === currentStepIndex;
                return (
                  <div key={step.id} className="relative z-10 flex flex-col items-center">
                    <div className={cn(
                      "w-4 h-4 rounded-full border-2 transition-colors",
                      isCompleted ? "bg-green-500 border-green-500" : 
                      isCurrent ? "bg-white border-blue-600 ring-4 ring-blue-100" : 
                      "bg-white border-neutral-200"
                    )} />
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>

      {/* Pro Details Sheet */}
      <div className="bg-white p-6 rounded-t-[32px] shadow-2xl border-t border-neutral-100">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-2xl bg-neutral-100 overflow-hidden">
            <img src="https://i.pravatar.cc/150?u=1" alt="Pro" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-neutral-900">John Smith</h3>
            <p className="text-sm text-neutral-500 font-medium">White Ford Transit • ABC-1234</p>
          </div>
          <div className="flex gap-2">
            <button className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center hover:bg-neutral-200 transition-colors">
              <Phone className="w-5 h-5 text-neutral-900" />
            </button>
            <button className="w-12 h-12 bg-neutral-100 rounded-xl flex items-center justify-center hover:bg-neutral-200 transition-colors">
              <MessageSquare className="w-5 h-5 text-neutral-900" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Distance</p>
              <p className="text-2xl font-black text-neutral-900">0.4 <span className="text-lg font-bold text-neutral-400">mi</span></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-black text-neutral-400 uppercase tracking-widest mb-1">Time</p>
              <p className="text-2xl font-black text-blue-600">4 <span className="text-lg font-bold text-blue-400">mins</span></p>
            </div>
          </div>
          
          <div className="h-2 bg-neutral-100 rounded-full overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: "75%" }}
              className="h-full bg-blue-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
