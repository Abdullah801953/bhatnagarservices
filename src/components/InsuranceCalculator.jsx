"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calculator, Shield, Users, IndianRupee, ArrowRight, Info } from "lucide-react";

export default function InsuranceCalculator() {
  const [calculatorType, setCalculatorType] = useState("health");
  const [premiumAmount, setPremiumAmount] = useState("--");
  const [age, setAge] = useState("");
  const [coverage, setCoverage] = useState("");

  const calculatePremium = () => {
    if (!age || !coverage) {
      alert("Please fill all required fields");
      return;
    }

    // Mock premium calculation based on inputs
    const baseRates = {
      health: 1000,
      life: 800,
      motor: 600,
      travel: 200
    };

    const coverageMultiplier = {
      "5 Lakhs": 1,
      "10 Lakhs": 1.8,
      "15 Lakhs": 2.5,
      "20 Lakhs": 3.2,
      "25 Lakhs": 3.8
    };

    const ageFactor = age < 30 ? 1 : age < 45 ? 1.2 : age < 60 ? 1.5 : 2;
    
    const calculatedPremium = Math.round(
      baseRates[calculatorType] * coverageMultiplier[coverage] * ageFactor
    );

    setPremiumAmount(calculatedPremium.toLocaleString());
  };

  const calculatorTypes = [
    { id: "health", name: "Health Insurance", icon: Users },
    { id: "life", name: "Life Insurance", icon: Shield },
    { id: "motor", name: "Motor Insurance", icon: Shield },
    { id: "travel", name: "Travel Insurance", icon: Shield }
  ];

  const coverageOptions = ["5 Lakhs", "10 Lakhs", "15 Lakhs", "20 Lakhs", "25 Lakhs"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <div className="text-center mb-12">
          <Badge className="mb-4 px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-700 border-blue-200">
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
          
          {/* Calculator Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  Calculate Your Premium
                  <Info className="w-5 h-5 text-gray-400" />
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Insurance Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Select Insurance Type *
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

                {/* Input Fields */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Age *
                    </label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="Enter your age"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      min="18"
                      max="75"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Coverage Amount *
                    </label>
                    <select 
                      value={coverage}
                      onChange={(e) => setCoverage(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Coverage</option>
                      {coverageOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <Button
                  onClick={calculatePremium}
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-lg font-semibold rounded-lg"
                >
                  Calculate Premium
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Premium Result */}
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

                <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 py-4 text-lg font-semibold rounded-lg mb-4">
                  Get Detailed Quote
                </Button>

                <div className="text-blue-200 text-sm space-y-1">
                  <p>* Premium calculated based on standard rates</p>
                  <p>* Final premium may vary</p>
                  <p>* Includes all applicable taxes</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}