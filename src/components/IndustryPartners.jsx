"use client";

import Image from "next/image";
import { partners } from "@/components/data/partners";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function IndustryPartners() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto text-center max-w-7xl">
        <p className="text-sm text-primary font-medium uppercase tracking-wider">
          Our Network
        </p>

        <h2 className="text-4xl font-bold mt-2">Industry Partners</h2>

        <p className="text-gray-600 mt-3 max-w-xl mx-auto">
          We work closely with leading insurers across health, life, and general
          categories to provide unbiased advice and faster servicing.
        </p>

        

        {/* Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 p-5 ">
          {partners.map((item, index) => (
            <Card
              key={index}
              className="relative aspect-[4/2] p-0 hover:shadow-lg transition-all border border-gray-200 overflow-hidden"
            >
              <Image
                src={item.logo}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 20vw"
              />
            </Card>
          ))}
        </div>
        <Button
          variant="outline"
          size="lg"
          className="col-span-2 md:col-span-1 rounded-full mt-4"
        >
          <Link href={"/partners"}>View All Partners</Link>
        </Button>
      </div>
    </section>
  );
}
