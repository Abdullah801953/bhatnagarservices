"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { features } from "@/components/data/features";
import { DollarSign, ShieldOff, Users, BarChart3, Clock, Zap } from "lucide-react";

const iconMap = {
  DollarSign: DollarSign,
  ShieldOff: ShieldOff,
  Users: Users,
  BarChart3: BarChart3,
};

export default function WhyChooseUs() {
  return (
    <section className="w-full py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
         
          <h1 className="text-4xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-2">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Us?
            </span>
          </h1>
          
          <p className="text-xl md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We make insurance{" "}
            <span className="font-semibold text-blue-600">simple</span>,{" "}
            <span className="font-semibold text-blue-600">transparent</span>, and{" "}
            <span className="font-semibold text-blue-600">accessible</span> for everyone
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-200 hover:translate-y-[-4px]"
              >
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-600 group-hover:scale-110 transition-all duration-300">
                    <IconComponent className="w-6 h-6 text-blue-600 group-hover:text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

       

        {/* Seamless Experience Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 md:p-12 text-white mx-auto w-full md:w-[60%]">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 mb-4">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-semibold">Seamless Experience</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
                Get customized quotes in just{" "}
                <span className="text-yellow-300">5 minutes</span>!
              </h3>
              <p className="text-lg text-blue-100 mb-6 max-w-2xl">
                Whatever your insurance needs, we make the process quick, simple, and hassle-free.
              </p>
            </div>
          </div>
        </div>

      
      </div>
    </section>
  );
}