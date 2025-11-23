"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { statsData } from "@/components/data/stats";
import { IndianRupee, Heart, Star, Headphones } from "lucide-react";

const iconMap = {
  IndianRupee: IndianRupee,
  Heart: Heart,
  Star: Star,
  Headphones: Headphones,
};

export default function TrustedByThousands({badgeTitle, heading}) {
  return (
    <section className="w-full py-20 bg-[#182a64] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <Badge 
            variant="secondary" 
            className="mb-6 px-6 py-2 text-base font-semibold bg-white/10 text-white border-white/20 hover:bg-white/20"
          >
            {badgeTitle}
          </Badge>
          
          <h2 className="text-4xl md:text-5xl lg:text-4xl font-bold text-white mb-6 leading-4">
            {heading}{" "}
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {statsData.map((stat, index) => {
            const IconComponent = iconMap[stat.icon];
            return (
              <Card 
                key={index} 
                className="group bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-500 hover:translate-y-[-8px] relative overflow-hidden"
              >
                {/* Gradient Border Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500"></div>
                
                <CardContent className="p-8 text-center relative z-10">
                  {/* Icon */}
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Main Value */}
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                    {stat.value}
                  </div>

                  {/* Label */}
                  <h3 className="text-lg font-semibold text-gray-200 mb-3">
                    {stat.label}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-400 leading-relaxed">
                    {stat.description}
                  </p>

                  {/* Animated underline */}
                  <div className="w-0 group-hover:w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto mt-4 transition-all duration-500"></div>
                </CardContent>

                {/* Floating particles */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping"></div>
                <div className="absolute bottom-2 left-2 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping delay-300"></div>
              </Card>
            );
          })}
        </div>

      

      </div>

      {/* Animated background elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-blue-400 rounded-full opacity-20 animate-bounce"></div>
      <div className="absolute bottom-1/3 right-20 w-3 h-3 bg-purple-400 rounded-full opacity-30 animate-bounce delay-1000"></div>
      <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-green-400 rounded-full opacity-40 animate-pulse"></div>
    </section>
  );
}