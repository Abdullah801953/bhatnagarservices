import React from "react";
import Image from "next/image";

const InsuranceImage = ({path}) => {
  return (
    <div>
      <Image
        src={path}
        width={700}
        height={700}
        alt="Insurance Plan"
        className="rounded-2xl shadow-xl w-full max-w-md lg:max-w-lg"
        priority
      />
    </div>
  );
};

export default InsuranceImage;
