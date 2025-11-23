"use client";

import { SERVICES } from "@/components/data/services";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export default function InsuranceServices() {
  return (
    <section className="py-20 bg-white">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto px-6">
        <Badge className="bg-blue-100 text-blue-600 rounded-full py-2 px-3 mb-4 text-[15px] font-semibold">
          🛡️ Complete Protection
        </Badge>

        <h2 className="text-4xl font-bold">
          Our Insurance Services
        </h2>

        <p className="text-gray-600 mt-3">
          Choose from our comprehensive range of insurance solutions tailored to
          protect what matters most to you.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6">
        {SERVICES.map((item, index) => (
          <Card
            key={index}
            className="overflow-hidden rounded-xl border hover:shadow-lg transition-shadow duration-300 py-0"
          >
            {/* Image + Icon */}
            <div className="relative h-60 w-full">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-sm">
                <item.icon className="text-blue-600 h-5 w-5" />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm">{item.description}</p>

              <Link
                href={item.link}
                className="text-blue-600 font-medium flex items-center gap-1 mt-4 hover:underline"
              >
                Learn More →
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
