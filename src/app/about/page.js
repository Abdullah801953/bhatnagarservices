"use client"
import React from "react";
import Image from "next/image";
import { AboutStatsSection } from "@/components/StatsSection";
import OurCoreValue from "@/components/OurCoreValue";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

const features = [
  "Licensed and certified insurance advisors with years of industry experience",
  "Partnerships with top insurance providers to offer you the best options",
  "Personalized service tailored to your unique needs and budget",
  "Quick and hassle-free claims support when you need it most",
  "Transparent pricing with no hidden fees or surprises",
  "Local presence in New Delhi with deep understanding of community needs",
  "24/7 customer support for emergencies and urgent queries",
  "Free consultations to help you understand your insurance options",
];

const handleWhatsAppClick = () => {
    // WhatsApp message with your business info
    const message = "Hello Bhatnagar Services! I'm interested in your insurance services. Please provide more information.";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919350135876?text=${encodedMessage}`, '_blank');
  };

const page = () => {
  return (
    <div className="text-center max-w-7xl mx-auto px-6 py-6 mt-20">
      <div className="mb-32">
        <h2 className="text-5xl font-bold text-black">
          About Bhatnagar Services
        </h2>

        <p className="text-gray-600 mt-3 text-lg">
          Your trusted insurance partner in New Delhi, dedicated to protecting
          what matters most to you and your family.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Right Content - Clean Image Section */}
        <div className="relative">
          {/* Main Image Only - No Extra UI */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="/img.jpg" // Replace with your actual image path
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

          {/* Main Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Our Story{" "}
          </h2>

          {/* Features Cards Grid */}
          <div className="grid grid-cols-1 gap-6">
            <p className="text-justify">
              Founded in 2010 by Sarthak Bhatnagar, Bhatnagar Services began
              with a simple mission: to provide honest, reliable insurance
              advice to families and businesses in New Delhi.
            </p>
            <p className="text-justify">
              Fifteen years later, we remain a proudly independent advisory firm
              that has grown alongside our community while staying true to our
              roots.
            </p>
            <p className="text-justify">
              What started as a small office in Sagar Pur has grown into a
              trusted name in the insurance industry, serving over 1000
              satisfied customers across Delhi NCR.
            </p>
            <p className="text-justify">
              We understand that insurance can be complex and overwhelming.
              That's why we take the time to understand your unique needs and
              guide you through every step of the process.
            </p>
            <p className="text-justify">
              Our commitment to transparency, integrity, and personalized
              service has earned us the trust of countless families and
              businesses who rely on us to protect their future.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10">
        <AboutStatsSection />
      </div>

      <div className="mt-10">
        <OurCoreValue />
      </div>

      <div className="mb-32">
        <h2 className="text-5xl font-bold text-black">Meet Our Team </h2>

        <p className="text-gray-600 mt-3 text-lg">
          Experienced insurance professionals dedicated to serving your needs
          with expertise and care.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20 mt-20">
          <div></div>
          <Card className="overflow-hidden rounded-xl border hover:shadow-lg transition-shadow duration-300 py-0">
            {/* Image + Icon */}
            <div className="relative h-[490px] w-full">
              <img
                src={"/pic.jpg"}
                alt="pic"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2">Sarthak Bhatnagar</h3>
              <span className="my-10 text-sm text-blue-600">
                Founder & Principal Advisor
              </span>
              <p className="text-gray-600 text-sm">
                With 15 years of experience in the insurance industry, Sarthak
                founded Bhatnagar Services with a vision to provide honest,
                comprehensive insurance solutions.
              </p>

              <Button className="rounded-full my-5 py-5 px-5" onClick={handleWhatsAppClick}>
                Book Consultation
              </Button>
            </div>
          </Card>
          <div></div>
        </div>
      </div>

      <div className="mb-32 md:w-1/2 w-full mx-auto text-justify">
        <h2 className="text-5xl font-bold text-black text-center">Why Choose Us?</h2>
        <ul className="space-y-4 my-7">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-4">
              <CheckCircle2 className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
              <span className="text-gray-700 text-lg">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default page;
