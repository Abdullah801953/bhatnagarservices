"use client";

import { STATS_DATA } from "@/components/data/stats";
import { Card } from "@/components/ui/card";

export function StatsSection() {
  return (
    <section className="w-full bg-[#f5faff] py-2">
      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-6 lg:px-0">
        {STATS_DATA.map(({ icon: Icon, value, label }, index) => (
          <Card
            key={index}
            className="flex flex-col items-center justify-center text-center p-6 bg-transparent border-none shadow-none"
          >
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-blue-100 mb-4">
              <Icon className="text-blue-600 w-8 h-8" />
            </div>

            <h2 className="text-3xl font-bold text-blue-600">{value}</h2>
            <p className="text-gray-600 text-sm mt-2 max-w-[150px]">{label}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}


import { Users, Handshake, Star, FileCheck } from "lucide-react";

export function AboutStatsSection() {
  const stats = [
    {
      icon: Users,
      value: "1000+",
      label: "Happy Customers",
      iconColor: "text-blue-600"
    },
    {
      icon: Handshake,
      value: "15+",
      label: "Insurance Partners",
      iconColor: "text-green-600"
    },
    {
      icon: Star,
      value: "100%",
      label: "Customer Satisfaction",
      iconColor: "text-amber-600"
    },
    {
      icon: FileCheck,
      value: "500+",
      label: "Claims Processed",
      iconColor: "text-purple-600"
    }
  ];

  return (
    <div className="w-full bg-blue-50 py-12 rounded-2xl">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                {/* Icon */}
                <div className="w-12 h-12 mx-auto mb-4 bg-white rounded-full flex items-center justify-center shadow-md">
                  <IconComponent className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                
                {/* Value */}
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                
                {/* Label */}
                <div className="text-gray-600 text-sm">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
