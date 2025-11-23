"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { servicesExcellence } from "@/components/data/services-excellence";
import { ArrowRight, CheckCircle2, Star } from "lucide-react";
import Link from "next/link";

export default function ServicesExcellence() {
  return (
    <section className="w-full py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>

      <div className="mx-auto px-4 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          

          {/* Right Content - Clean Image Section */}
          <div className="relative">
            {/* Main Image Only - No Extra UI */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/professional-insurance-advisor-showing-policy-docu.jpg" // Replace with your actual image path
                alt="Bhatnagar Insurance Services"
                width={600}
                height={600}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>

          {/* Left Content - Information Section */}
          <div className="space-y-8">
            {/* Header Badge */}
            <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200"
            >
              <Star className="w-4 h-4 mr-2" />
              Why Choose Us
            </Badge>

            {/* Main Heading */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Bhatnagar Services Excellence{" "}
             
            </h2>

            {/* Features Cards Grid */}
            <div className="grid grid-cols-1 gap-6">
              {servicesExcellence.map((service) => (
                <Card
                  key={service.id}
                  className="border border-gray-200 hover:border-blue-200 hover:shadow-lg transition-all duration-300 group cursor-pointer"
                >
                  <CardContent className="py-0 px-5">
                    <div className="flex items-start gap-4">
                      {/* Check Icon */}
                      <div
                        className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-r ${service.gradient} flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300`}
                      >
                        <CheckCircle2 className="w-6 h-6 text-white" />
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-gray-700 transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* CTA Button */}
            <Button
              size="lg"
              className="rounded-full px-8 py-6 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <Link href={"/about"}>Learn More About Us</Link>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
