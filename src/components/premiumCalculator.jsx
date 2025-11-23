"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { calculator } from "@/components/data/calculator";
import { Heart, Shield, Car, Plane, Calculator, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

const iconMap = {
  DollarSign: Heart,
  ShieldOff: Shield,
  Users: Car,
  BarChart3: Plane,
};

export default function PremiumCalculators() {
  return (
    <section className="w-full py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <Badge 
            variant="secondary" 
            className="mb-6 px-6 py-2 text-base font-semibold bg-gray-700 text-white border-white/20 hover:bg-white/20"
          >
           <Calculator className="w-5"/> Premium Tools
          </Badge>
          <h1 className="text-4xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-2">
            Instant Premium Calculators
          </h1>
          
          <p className="text-xl md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Compare premiums for different products in minutes and shortlist plans before talking to an advisor.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {calculator.map((feature, index) => {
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
                <CardFooter>
                    <Link href="/calculator" className="text-blue-800 underline">Open Calculator <ArrowRight className="inline"/></Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      
      </div>
    </section>
  );
}