"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { UserCheck, Phone, CreditCard, FileCheck, ArrowRight } from "lucide-react";
import { claimProcessSteps } from "@/components/data/claim-process";

const iconMap = {
  UserCheck: UserCheck,
  Phone: Phone,
  CreditCard: CreditCard,
  FileCheck: FileCheck
};

export default function ClaimProcess() {
  return (
    <section className="w-full py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <Badge 
            variant="secondary" 
            className="mb-4 px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-700 border-blue-200"
          >
            Simple Claim Process
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Quick & Hassle-Free Claims
          </h1>
          
         
        </div>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {claimProcessSteps.map((step, index) => {
            const IconComponent = iconMap[step.icon];
            const isLast = index === claimProcessSteps.length - 1;
            
            return (
              <div key={step.step} className="relative">
                {/* Step Card */}
                <Card className="bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 group">
                  <CardContent className="p-6 text-center">
                    {/* Step Number */}
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                      {step.step}
                    </div>
                    
                    {/* Icon */}
                    <div className="w-12 h-12 mx-auto mb-4 bg-blue-100 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </CardContent>
                </Card>

                {/* Arrow Connector (except for last step) */}
                {!isLast && (
                  <div className="hidden lg:block absolute -right-6 top-1/2 transform -translate-y-1/2 z-10">
                    <ArrowRight className="w-8 h-8 text-black" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

       
      </div>
    </section>
  );
}