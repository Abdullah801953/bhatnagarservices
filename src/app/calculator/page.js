"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calculator, Shield, Users, IndianRupee, ArrowRight } from "lucide-react";

export default function CalculatorPage() {
  const [calculatorType, setCalculatorType] = useState("health");
  const [premiumAmount, setPremiumAmount] = useState("--");

  const calculatePremium = () => {
    // Mock calculation - replace with actual logic
    const amounts = {
      health: "8,500",
      life: "12,000", 
      motor: "4,200",
      travel: "1,800"
    };
    setPremiumAmount(amounts[calculatorType]);
  };

  const calculatorTypes = [
    { id: "health", name: "Health Insurance", icon: Users },
    { id: "life", name: "Life Insurance", icon: Shield },
    { id: "motor", name: "Motor Insurance", icon: Shield },
    { id: "travel", name: "Travel Insurance", icon: Shield }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <Badge 
            variant="secondary" 
            className="mb-4 px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-700 border-blue-200"
          >
            <Calculator className="w-4 h-4 mr-2" />
            Premium Calculator
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Insurance Premium Calculator
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Calculate your insurance premium instantly and find the best plan for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Side - Calculator Options */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Calculate Your Premium
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Insurance Type Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Insurance Type
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {calculatorTypes.map((type) => {
                      const IconComponent = type.icon;
                      return (
                        <button
                          key={type.id}
                          onClick={() => setCalculatorType(type.id)}
                          className={`p-4 rounded-lg border-2 text-center transition-all duration-200 ${
                            calculatorType === type.id
                              ? "border-blue-500 bg-blue-50 text-blue-700"
                              : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                          }`}
                        >
                          <IconComponent className={`w-6 h-6 mx-auto mb-2 ${
                            calculatorType === type.id ? "text-blue-600" : "text-gray-500"
                          }`} />
                          <span className="text-sm font-medium">{type.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Calculator Form */}
                <div className="space-y-4">
                  {/* Age Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Age
                    </label>
                    <input
                      type="number"
                      placeholder="Enter your age"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Coverage Amount */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Coverage Amount
                    </label>
                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                      <option>Select Coverage</option>
                      <option>5 Lakhs</option>
                      <option>10 Lakhs</option>
                      <option>15 Lakhs</option>
                      <option>20 Lakhs</option>
                      <option>25 Lakhs</option>
                    </select>
                  </div>

                  {/* Family Members (for health insurance) */}
                  {calculatorType === "health" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Family Members to Cover
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option>Individual</option>
                        <option>2 Members</option>
                        <option>3 Members</option>
                        <option>4 Members</option>
                        <option>5+ Members</option>
                      </select>
                    </div>
                  )}

                  {/* Vehicle Type (for motor insurance) */}
                  {calculatorType === "motor" && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Vehicle Type
                      </label>
                      <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option>Car</option>
                        <option>Bike</option>
                        <option>Scooter</option>
                        <option>Commercial Vehicle</option>
                      </select>
                    </div>
                  )}

                  {/* Calculate Button */}
                  <Button
                    onClick={calculatePremium}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-lg font-semibold rounded-lg"
                  >
                    Calculate Premium
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Side - Premium Result */}
          <div>
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white sticky top-8">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center">
                  <IndianRupee className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-2">Estimated Premium</h3>
                
                <div className="text-4xl md:text-5xl font-bold mb-4">
                  ₹{premiumAmount}
                </div>
                
                <p className="text-blue-100 mb-6">
                  per year
                </p>

                <Button 
                  className="w-full bg-white text-blue-600 hover:bg-gray-100 py-4 text-lg font-semibold rounded-lg"
                >
                  Get Detailed Quote
                </Button>

                <div className="mt-6 pt-6 border-t border-blue-500">
                  <p className="text-blue-200 text-sm">
                    * Premium calculated based on standard rates. Final premium may vary.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <Users className="w-8 h-8 text-blue-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">10,000+ Customers</h3>
              <p className="text-gray-600 text-sm">Trust our premium calculations</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <Shield className="w-8 h-8 text-green-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Accurate Estimates</h3>
              <p className="text-gray-600 text-sm">Based on actual insurer rates</p>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-md">
            <CardContent className="p-6 text-center">
              <Calculator className="w-8 h-8 text-purple-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Instant Results</h3>
              <p className="text-gray-600 text-sm">Get your premium in seconds</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}