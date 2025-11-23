import PlanHeroSection from "@/components/PlanHeroSection";
import React from "react";
import Insurance from "@/components/Insurance";
import InsurancePlans from "@/components/InsurancePlans";
import ClaimProcess from "@/components/ClaimProcess";
import InsuranceImage from "@/components/InsuranceImage";

const LifeInsurancePage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Content */}
          <div className="order-2 lg:order-1">
            <PlanHeroSection 
              heading={"Travel Insurance for Peace of Mind"}
              title={"Comprehensive travel insurance coverage for domestic and international trips with medical emergency, trip cancellation, and baggage protection."}
              btntext1={"Get Life Insurance Quote"}
              btntext2={"Calculate Premium"}
            />
          </div>
          
          {/* Right Side - Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end mt-50">
            <div className="relative">
              <InsuranceImage 
                path="/single-trip-vs-multi-trip-travel-insurance-which-is-better-1697091421.jpg"
                alt="Life Insurance"
              />
            </div>
          </div>
        </div>
        <Insurance/>
        <InsurancePlans/>
        <ClaimProcess/>
      </div>
    </div>
  );
};

export default LifeInsurancePage;