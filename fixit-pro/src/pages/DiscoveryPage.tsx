import React, { useState, useEffect } from "react";
import Map, { Marker, NavigationControl } from "react-map-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MapPin, Star, Clock, ShieldCheck, Search, Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Pro } from "../types";

const MAPBOX_TOKEN = "pk.eyJ1IjoiYWlzdHVkaW8iLCJhIjoiY2x1eGZ4Z3Z4MGZ4ZzJpcGZ4Z3Z4MGZ4CJ9.x_x_x_x_x_x_x_x_x_x_x";

export function DiscoveryPage() {
  const [pros, setPros] = useState<Pro[]>([]);
  const [filteredPros, setFilteredPros] = useState<Pro[]>([]);
  const [selectedPro, setSelectedPro] = useState<Pro | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [viewState, setViewState] = useState({
    latitude: 37.7749,
    longitude: -122.4194,
    zoom: 12
  });

  useEffect(() => {
    fetch("/api/pros")
      .then(res => res.json())
      .then(data => {
        setPros(data);
        setFilteredPros(data);
      });
  }, []);

  useEffect(() => {
    let result = pros;
    if (searchQuery) {
      result = result.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (activeCategory) {
      result = result.filter(p => p.category === activeCategory);
    }
    setFilteredPros(result);
  }, [searchQuery, activeCategory, pros]);

  const categories = ["Plumber", "Electrician", "Emergency", "Handyman"];

  return (
    <div className="relative h-full w-full flex flex-col">
      {/* Search and Filters Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex flex-col gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
          <Input
            placeholder="Search pros..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11 bg-white/95 backdrop-blur shadow-lg border-none rounded-xl"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-neutral-400" />
            </button>
          )}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-md",
                activeCategory === cat ? "bg-blue-600 text-white" : "bg-white/95 text-neutral-600 hover:bg-neutral-50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1">
        <Map
          {...viewState}
          onMove={evt => setViewState(evt.viewState)}
          style={{ width: "100%", height: "100%" }}
          mapStyle="mapbox://styles/mapbox/light-v11"
          mapboxAccessToken={MAPBOX_TOKEN}
        >
          <NavigationControl position="bottom-right" />
          
          {filteredPros.map(pro => (
            <Marker
              key={pro.id}
              latitude={pro.lat}
              longitude={pro.lng}
              onClick={e => {
                e.originalEvent.stopPropagation();
                setSelectedPro(pro);
              }}
            >
              <motion.div
                whileHover={{ scale: 1.2 }}
                className={cn(
                  "w-10 h-10 rounded-full border-2 border-white shadow-lg flex items-center justify-center cursor-pointer transition-colors",
                  selectedPro?.id === pro.id ? "bg-blue-700 scale-110" : "bg-blue-600"
                )}
              >
                <MapPin className="text-white w-5 h-5" />
              </motion.div>
            </Marker>
          ))}
        </Map>
      </div>

      {/* Bottom Sheet for Selected Pro */}
      <AnimatePresence>
        {selectedPro && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl p-6 z-50 border-t border-neutral-200"
          >
            <div className="w-12 h-1.5 bg-neutral-200 rounded-full mx-auto mb-6" />
            
            <div className="flex gap-4 mb-6">
              <div className="w-24 h-24 rounded-2xl bg-neutral-100 overflow-hidden">
                <img 
                  src={`https://i.pravatar.cc/150?u=${selectedPro.id}`} 
                  alt={selectedPro.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h2 className="text-xl font-bold text-neutral-900">{selectedPro.name}</h2>
                  <Badge className="bg-blue-100 text-blue-700 border-none">
                    <Star className="w-3 h-3 fill-current mr-1" />
                    {selectedPro.rating}
                  </Badge>
                </div>
                <p className="text-sm text-neutral-500 font-medium uppercase tracking-wider mb-2">
                  {selectedPro.category}
                </p>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-[10px] font-bold">
                    <ShieldCheck className="w-3 h-3 mr-1" /> LICENSED
                  </Badge>
                  <Badge variant="outline" className="text-[10px] font-bold">
                    <Clock className="w-3 h-3 mr-1" /> {"< 30 MINS"}
                  </Badge>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-2xl font-black text-neutral-900">${selectedPro.price}</span>
                <span className="text-neutral-400 font-medium ml-1">/ hr</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-neutral-400 font-bold uppercase tracking-widest">Estimated Arrival</p>
                <p className="text-sm font-bold text-neutral-900">12 - 18 mins</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="h-12 rounded-xl font-bold border-neutral-200" onClick={() => setSelectedPro(null)}>
                CLOSE
              </Button>
              <Button className="h-12 rounded-xl font-bold bg-blue-600 hover:bg-blue-700">
                BOOK NOW
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { cn } from "@/lib/utils";
