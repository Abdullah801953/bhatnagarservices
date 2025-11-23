"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { clients } from "@/components/data/clients";
import { Badge } from "@/components/ui/badge";
import { Airplay } from "lucide-react";
import { Quote } from "lucide-react";
import { Button } from "./ui/button";
import Link from "next/link";

export default function OurClients() {
  return (
    <section className="w-full py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16">
          <Badge
            variant="secondary"
            className="px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200"
          >
            <Quote className="w-4 h-4 mr-2" />
            Customer Reviews
          </Badge>
          <h1 className="text-4xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-2">
            Clients Love Working With Us
          </h1>

          <p className="text-xl md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Real feedback from families and businesses we support every day.{" "}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
          {clients.map((feature, index) => {
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-200 hover:translate-y-[-4px]"
              >
                <CardContent>
                  <Quote className="text-blue-700" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.comment}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {feature.name}
                  </p>
                  <span className="text-sm">{feature.address}</span>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <div className="flex items-center justify-center">
        <Button
          variant="outline"
          size="lg"
          className="col-span-2 md:col-span-1 rounded-full mt-4"
        >
          <Link href={"/faq"}>View Full FAQ</Link>
        </Button>
      </div>
    </section>
  );
}
