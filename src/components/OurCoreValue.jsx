"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { OurCoreData } from "@/components/data/features";
import { DollarSign, ShieldOff, Users, BarChart3, Clock, Zap } from "lucide-react";

const iconMap = {
  DollarSign: DollarSign,
  ShieldOff: ShieldOff,
  Users: Users,
  BarChart3: BarChart3,
};

export default function OurCoreValue() {
  return (
    <section className="w-full py-10 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
         
          <h1 className="text-4xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-2">
          Our Core Values
          </h1>
          
          <p className="text-xl md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
           The principles that guide everything we do and shape our relationships with clients.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {OurCoreData.map((feature, index) => {
            const IconComponent = iconMap[feature.icon];
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border border-black hover:border-blue-200 hover:translate-y-[-4px] bg-transparent"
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

       

      

      
      </div>
    </section>
  );
}