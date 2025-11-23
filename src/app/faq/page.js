"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqItems = [
    {
      question: "What types of insurance do you offer?",
      answer: "We offer a wide range of insurance products including life insurance, health insurance, motor insurance, home insurance, travel insurance, and business insurance. Our expert advisors help you choose the right coverage based on your specific needs and budget."
    },
    {
      question: "How do I file an insurance claim?",
      answer: "You can file a claim by contacting our claims department directly via phone or through our online portal. Our team will guide you through the process, help with documentation, and ensure quick settlement. For urgent claims, we provide 24/7 support."
    },
    {
      question: "What documents are required for insurance claims?",
      answer: "Required documents vary by insurance type. Generally, you'll need claim forms, identity proof, policy documents, and incident-specific documents like medical reports, FIR copies, or repair estimates. Our team provides a complete checklist based on your claim type."
    },
    {
      question: "How can I renew my insurance policy?",
      answer: "Policy renewal can be done online through our portal, via phone with our support team, or by visiting our office. We send renewal reminders before policy expiry to ensure continuous coverage without any gaps."
    },
    {
      question: "What is the typical claim settlement time?",
      answer: "Claim settlement time depends on the complexity and documentation. Simple claims are typically settled within 7-10 working days, while complex cases may take 15-30 days. We strive for quick processing and keep you updated throughout the process."
    },
    {
      question: "Can I modify my insurance coverage after purchase?",
      answer: "Yes, most policies allow coverage modifications like sum insured changes, add-on riders, or beneficiary updates. Contact our support team to discuss available options and any applicable charges for modifications."
    },
    {
      question: "Do you provide support for claim documentation?",
      answer: "Absolutely! Our claims team provides complete guidance on required documentation, helps fill claim forms, and verifies documents before submission to ensure smooth processing and avoid rejections due to documentation issues."
    },
    {
      question: "What makes your services different from others?",
      answer: "We offer personalized advisory services, 24/7 claim support, transparent processes, and long-term relationship building. Our expertise in insurance products and commitment to customer satisfaction sets us apart in the industry."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-white py-12 border-b mt-30">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find quick answers to common questions about our insurance services and processes.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-sm border">
            {faqItems.map((item, index) => (
              <div 
                key={index} 
                className={`border-b border-gray-200 last:border-b-0 ${
                  openIndex === index ? 'bg-blue-50' : ''
                }`}
              >
                <button
                  className="w-full px-8 py-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => toggleFAQ(index)}
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {item.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-8 pb-6">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <p className="text-gray-700 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          
        </div>
      </section>
    </div>
  );
}