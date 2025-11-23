"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Star, Shield } from "lucide-react";
import { insurancePlans } from "@/components/data/insurance-plans";

export default function InsurancePlans({ className, onPlanSelect }) {
  const handlePlanSelect = (planId) => {
    if (onPlanSelect) {
      onPlanSelect(planId);
    }
    console.log('Plan selected:', planId);
  };

   const handleWhatsAppClick = () => {
    // WhatsApp message with your business info
    const message = "Hello Bhatnagar Services! I'm interested in your insurance services. Please provide more information.";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919350135876?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className={`w-full py-20  ${className || ''}`}>
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
         
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Flexible plans to match your needs and budget
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insurancePlans.map((plan) => (
            <PlanCard 
              key={plan.id}
              plan={plan}
              onSelect={handlePlanSelect}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Individual Plan Card Component
function PlanCard({ plan, onSelect }) {
  const isPopular = plan.popular;

  return (
    <Card 
      className={`
        relative border-2 transition-all duration-300 hover:shadow-xl
        ${isPopular 
          ? "border-blue-500 shadow-lg scale-105" 
          : "border-gray-200 hover:border-blue-300"
        }
      `}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 border-0">
            <Star className="w-3 h-3 mr-1 fill-current" />
            Most Popular
          </Badge>
        </div>
      )}

      <CardHeader className="text-center pb-4 pt-8">
        <h3 className={`
          text-2xl font-bold
          ${isPopular ? "text-blue-600" : "text-gray-900"}
        `}>
          {plan.name}
        </h3>
        
        {/* Coverage Amount */}
        <div className="mt-4">
          <div className="text-3xl font-bold text-gray-900">
            {plan.coverageAmount}
          </div>
          <div className="text-gray-600 text-sm mt-1">
            Coverage Amount
          </div>
        </div>

        {/* Price */}
        <div className="mt-4">
          <div className="text-2xl font-bold text-green-600">
            {plan.price}
          </div>
        </div>
      </CardHeader>

      <CardContent className="border-t border-gray-100 pt-6">
        {/* Features List */}
        <ul className="space-y-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700 text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter className="pt-6">
        <Button
          onClick={() => onSelect(plan.id)}
          className={`
            w-full py-6 text-lg font-semibold rounded-xl transition-all duration-300
            ${isPopular
              ? "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              : "bg-gray-900 hover:bg-gray-800"
            }
          `}
          size="lg"
        >
          Get This Plan
        </Button>
      </CardFooter>
    </Card>
  );
}