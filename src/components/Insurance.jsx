"use client";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import { insurance } from "@/components/data/insurance";
import {
  Heart,
  Shield,
  Car,
  BarChart3,
} from "lucide-react";

const iconMap = {
  DollarSign: Heart,
  ShieldOff: Shield,
  Users: Car,
  BarChart3: BarChart3, // Added missing icon
};

export default function Insurance() {
  return (
    <section className="w-full py-20 ">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-2">
            Health Insurance Benefits
          </h1>

          <p className="text-xl md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive coverage designed to protect you and your loved ones.{" "}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {insurance.map((feature, index) => {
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
                    {feature.title} {/* Changed from feature.value to feature.title */}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description} {/* Changed from feature.label to feature.description */}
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