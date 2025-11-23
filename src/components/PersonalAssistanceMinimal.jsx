"use client";

import { Card, CardContent } from "@/components/ui/card";
import { contactInfo } from "@/components/data/contact-info";
import { Phone, MessageCircle, MapPin } from "lucide-react";

const iconMap = {
  Phone: Phone,
  MessageCircle: MessageCircle,
  MapPin: MapPin,
};

export default function PersonalAssistance() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Need Personal Assistance?
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Reach out anytime. We are available on phone, WhatsApp, and email.
          </p>
        </div>

        {/* Contact Methods - Three Cards Only */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactInfo.map((contact) => {
            const IconComponent = iconMap[contact.icon];
            return (
              <Card 
                key={contact.id}
                className="border-0 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer hover:translate-y-[-4px]"
                onClick={() => window.open(contact.action, '_blank')}
              >
                <CardContent className="p-8 text-center">
                  {/* Icon */}
                  <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${contact.gradient} flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {contact.title}
                  </h3>
                  <p className="text-xl text-gray-800 font-medium mb-2">
                    {contact.value}
                  </p>
                  <p className="text-sm text-gray-600">
                    {contact.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}