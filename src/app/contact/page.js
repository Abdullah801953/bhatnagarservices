"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phoneNumber: "",
    service: "",
    message: ""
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
    const message = `📞 *New Contact Request - Bhatnagar Services* 📞

*First Name:* ${formData.firstName}
*Email:* ${formData.email}
*Phone Number:* ${formData.phoneNumber}
*Service Interested In:* ${formData.service}
*Message:* ${formData.message}

_Submitted via Website Contact Form_`;

    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/919350135876?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-white py-12 border-b mt-30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Contact Information
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Visit our office, give us a call, or send us a message. We're always ready to assist you with your insurance needs.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              {/* Office Address */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-gray-900">Office Address</h2>
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-gray-700">
                      RZ-798, Main Sagar Pur<br />
                      New Delhi - 10046<br />
                      India
                    </p>
                    <button className="text-blue-600 hover:text-blue-700 font-medium mt-2">
                      View on Google Maps
                    </button>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8">
                {/* Phone & WhatsApp */}
                <div className="space-y-4 mb-8">
                  <h3 className="text-xl font-semibold text-gray-900">Phone & WhatsApp</h3>
                  <div className="flex items-start gap-3">
                    <Phone className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700 text-lg font-medium">+91 93501 35876</p>
                      <button 
                        onClick={() => window.open('https://wa.me/919350135876', '_blank')}
                        className="text-green-600 hover:text-green-700 font-medium mt-1 flex items-center gap-1"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat on WhatsApp
                      </button>
                    </div>
                  </div>
                </div>

                {/* Email Address */}
                <div className="space-y-4 mb-8">
                  <h3 className="text-xl font-semibold text-gray-900">Email Address</h3>
                  <div className="flex items-start gap-3">
                    <Mail className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <a 
                        href="mailto:service.sbhatnagar@gmail.com"
                        className="text-gray-700 text-lg font-medium hover:text-blue-600"
                      >
                        service.sbhatnagar@gmail.com
                      </a>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-gray-900">Business Hours</h3>
                  <div className="flex items-start gap-3">
                    <Clock className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-gray-700">
                        Monday - Saturday: 10:00 AM - 7:00 PM<br />
                        Sunday: Closed<br />
                        <span className="text-blue-600 font-medium">Emergency support: 24/7</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gray-50 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    First Name *
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="John"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                {/* Service Interested In */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Service Interested in *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="Life Insurance">Life Insurance</option>
                    <option value="Health Insurance">Health Insurance</option>
                    <option value="Motor Insurance">Motor Insurance</option>
                    <option value="Home Insurance">Home Insurance</option>
                    <option value="Travel Insurance">Travel Insurance</option>
                    <option value="Business Insurance">Business Insurance</option>
                    <option value="Investment Plans">Investment Plans</option>
                    <option value="Retirement Planning">Retirement Planning</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us how we can help you..."
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-vertical"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 px-6 rounded-lg font-semibold text-lg transition-colors"
                >
                  Send Message via WhatsApp
                </button>

                <p className="text-center text-gray-600 text-sm mt-4">
                  We'll respond to your inquiry within 24 hours
                </p>
              </form>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                  <MapPin className="w-6 h-6 text-blue-600" />
                  Visit Our Office
                </h2>
                <p className="text-gray-600 mt-1">
                  Located in the heart of Sagar Pur, New Delhi
                </p>
              </div>
              
              {/* Map Container */}
              <div className="aspect-video bg-gray-100 relative">
                {/* Placeholder for Map */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                    <p className="text-gray-700 font-semibold">Google Maps Integration</p>
                    <p className="text-gray-600 text-sm mt-2">
                      RZ-798, Main Sagar Pur, New Delhi - 10046
                    </p>
                    <button className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold">
                      View Larger Map
                    </button>
                  </div>
                </div>
              </div>

              {/* Map Footer */}
              <div className="p-4 bg-gray-50 border-t border-gray-200">
                <p className="text-gray-500 text-sm text-center">
                  Some custom on-map content could not be displayed.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}