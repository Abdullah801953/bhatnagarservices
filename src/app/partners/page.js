import IndustryPartners from "@/components/IndustryPartners";

import React from "react";

const page = () => {
  return (
    <div className="text-center max-w-7xl mx-auto px-6 py-6 mt-20">
      <div className="mb-32">
        <h2 className="text-5xl font-bold text-black">Our Industry Partners</h2>

        <p className="text-gray-600 mt-3 text-lg">
          We collaborate with India’s leading health, life, and general insurers
          so you get unbiased advice, wide product access, and faster service.{" "}
        </p>
        <IndustryPartners/>
      </div>
    </div>
  );
};

export default page;
