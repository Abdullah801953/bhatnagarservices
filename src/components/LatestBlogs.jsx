"use client";

import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { latestBlogs } from "@/components/data/blog";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Airplay, ArrowRight } from "lucide-react";


export default function LatestBlogs() {
  return (
    <section className="w-full py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header Section */}
        <div className="text-center mb-16">
         <Badge
              variant="secondary"
              className="px-4 py-2 text-sm font-semibold bg-blue-100 text-blue-700 border-blue-200 hover:bg-blue-200"
            >
              <Airplay className="w-4 h-4 mr-2" />
              Insights & News
            </Badge>
          <h1 className="text-4xl md:text-4xl lg:text-4xl font-bold text-gray-900 mb-2">
          Latest from Our Blog
          </h1>
          
          <p className="text-xl md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
           Stay updated with regulatory changes, plan comparisons, and money-saving tips curated by our experts.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {latestBlogs.map((feature, index) => {
           
            return (
              <Card 
                key={index} 
                className="group hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-200 hover:translate-y-[-4px]"
              >
                <CardContent>
                    <h3 className="text-md font-bold text-blue-600 mb-3">
                    {feature.date}
                  </h3>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.label}
                  </p>
                </CardContent>
                <CardFooter>
                    <Link href="/blog" className="text-blue-800 underline">Read Article<ArrowRight className="inline"/></Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      
      </div>
    </section>
  );
}