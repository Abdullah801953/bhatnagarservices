"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Phone, Upload, CheckCircle2, Clock, Users, Shield } from "lucide-react";
import { useState } from "react";

export default function ClaimsPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    email: "",
    policyNumber: "",
    insuranceType: "",
    claimDetails: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // WhatsApp message format
    const message = `🚨 *New Claim Request* 🚨
    
*Full Name:* ${formData.fullName}
*Phone Number:* ${formData.phoneNumber}
*Email:* ${formData.email}
*Policy Number:* ${formData.policyNumber}
*Insurance Type:* ${formData.insuranceType}
*Claim Details:* ${formData.claimDetails}

_This claim was submitted via online form_`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/919350135876?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center text-white">
            <Badge className="mb-4 px-4 py-2 text-sm font-semibold bg-white/20 text-white border-white/30">
              <FileText className="w-4 h-4 mr-2" />
              Claims Assistance
            </Badge>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Hassle-Free Claim Settlement
            </h1>
            
            <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
              We guide you through every step of the claim process for quick and smooth settlements
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full">
                <Phone className="w-5 h-5 mr-2" />
                Call Claims Helpline
              </Button>
              <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold rounded-full">
                <Upload className="w-5 h-5 mr-2" />
                Upload Documents
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Claims Form Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <Card className="border-0 shadow-xl">
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-3xl font-bold text-gray-900">
                Submit Claim Request
              </CardTitle>
              <p className="text-gray-600 text-lg mt-2">
                Fill in the details below and our team will contact you shortly
              </p>
            </CardHeader>
            
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      placeholder="Enter phone number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Policy Number */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Policy Number *
                    </label>
                    <input
                      type="text"
                      name="policyNumber"
                      value={formData.policyNumber}
                      onChange={handleInputChange}
                      placeholder="Enter policy number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    />
                  </div>

                  {/* Insurance Type */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">
                      Insurance Type *
                    </label>
                    <select
                      name="insuranceType"
                      value={formData.insuranceType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      required
                    >
                      <option value="">Select insurance type</option>
                      <option value="Health Insurance">Health Insurance</option>
                      <option value="Motor Insurance">Motor Insurance</option>
                      <option value="Life Insurance">Life Insurance</option>
                      <option value="Home Insurance">Home Insurance</option>
                      <option value="Travel Insurance">Travel Insurance</option>
                    </select>
                  </div>
                </div>

                {/* Claim Details */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Claim Details *
                  </label>
                  <textarea
                    name="claimDetails"
                    value={formData.claimDetails}
                    onChange={handleInputChange}
                    placeholder="Describe your claim in detail"
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
                    required
                  />
                </div>

                {/* Terms Checkbox */}
                <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                  <input
                    type="checkbox"
                    id="terms"
                    className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    required
                  />
                  <label htmlFor="terms" className="text-sm text-gray-700">
                    After submitting, our claims team will contact you within 24 hours. 
                    For urgent claims, please call us directly at +91 93501 35876.
                  </label>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 py-4 text-lg font-semibold"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Submit Claim Request
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Claims Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple 4-Step Claim Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Follow these easy steps for quick claim settlement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: 1,
                icon: FileText,
                title: "Notify Claim",
                description: "Inform us immediately after the incident via call or online"
              },
              {
                step: 2,
                icon: Upload,
                title: "Submit Documents",
                description: "Upload required documents through our portal or email"
              },
              {
                step: 3,
                icon: CheckCircle2,
                title: "Verification",
                description: "Our team verifies documents and processes your claim"
              },
              {
                step: 4,
                icon: Clock,
                title: "Settlement",
                description: "Receive claim amount in your bank account quickly"
              }
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <Card key={index} className="border-0 shadow-lg text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full flex items-center justify-center">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {item.step}
                      </div>
                    </div>
                    <IconComponent className="w-8 h-8 text-blue-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600">{item.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Required Documents Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Required Documents for Claims
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Keep these documents ready for smooth claim processing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                category: "Health Insurance",
                documents: [
                  "Claim form duly filled",
                  "Original hospital bills",
                  "Discharge summary",
                  "Medical reports and prescriptions"
                ]
              },
              {
                category: "Motor Insurance",
                documents: [
                  "FIR copy (if applicable)",
                  "Vehicle RC copy",
                  "Driving license copy",
                  "Repair estimates and bills"
                ]
              },
              {
                category: "Life Insurance",
                documents: [
                  "Claim form with nominee details",
                  "Death certificate",
                  "Policy documents",
                  "Identity proof of nominee"
                ]
              }
            ].map((category, index) => (
              <Card key={index} className="border border-gray-200 shadow-sm">
                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {category.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {category.documents.map((doc, docIndex) => (
                      <li key={docIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Quick Claim Actions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <Phone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">24/7 Claims Helpline</h3>
                <p className="text-gray-600 mb-6">
                  Call our dedicated claims support team for immediate assistance
                </p>
                <div className="text-2xl font-bold text-blue-600 mb-4">
                  +91 93501 35876
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 py-4 text-lg font-semibold">
                  Call Now
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-8 text-center">
                <Upload className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Upload Documents</h3>
                <p className="text-gray-600 mb-6">
                  Submit your claim documents securely through our online portal
                </p>
                <Button className="w-full bg-green-600 hover:bg-green-700 py-4 text-lg font-semibold">
                  Upload Now
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: Users, value: "10,000+", label: "Claims Processed" },
              { icon: Clock, value: "24-48", label: "Hours Response Time" },
              { icon: Shield, value: "98%", label: "Claim Settlement Rate" },
              { icon: CheckCircle2, value: "4.8/5", label: "Customer Satisfaction" }
            ].map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <IconComponent className="w-8 h-8 text-white mx-auto mb-4" />
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-blue-100">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}