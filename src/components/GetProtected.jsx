"use client";

import { Card, CardContent } from "@/components/ui/card";
import { protect } from "@/components/data/stats";
import { Phone, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";

const iconMap = {
  icon: Phone,
};

const handleWhatsAppClick = () => {
    // WhatsApp message with your business info
    const message = "Hello Bhatnagar Services! I'm interested in your insurance services. Please provide more information.";
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919350135876?text=${encodedMessage}`, '_blank');
  };

export default function GetProtected() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Contact Methods - Three Cards Only */}
        <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
          {protect.map((prot, index) => {
            const IconComponent = iconMap[prot.icon];
            return (
              <Card
                key={index}
                className="bg-gray-400 border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer hover:translate-y-[-4px]"
                onClick={() => window.open(contact.action, "_blank")}
              >
                <CardContent className="p-8 text-center">
                  {/* Content */}
                  <div className="w-[70%] mx-auto">
                    <h3 className="text-5xl font-semibold text-white mb-2">
                      {prot.heading}
                    </h3>
                    <p className="text-2xl text-white font-medium mb-2">
                      {prot.value}
                    </p>
                  </div>
                    <div className="block md:flex justify-center mt-4 gap-4">
                        <Button className="rounded-full py-6 px-6 mb-5 md:mb-0"  onClick={handleWhatsAppClick}>Schedule Consultation <ArrowRight/></Button>
                        <Button className="rounded-full py-6 px-6"  onClick={handleWhatsAppClick}>+91 93501 35876 <Phone/></Button>
                    </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
