import InsuranceServices from '@/components/InsuranceServices'
import React from 'react'

const page = () => {
  return (
    <div className="text-center max-w-7xl mx-auto px-6 py-6 mt-20">
      <div className="mb-32">
        <h2 className="text-5xl font-bold text-black">
          Insurance Learning Center
        </h2>

        <p className="text-gray-600 mt-3 text-lg">
        Comprehensive guides and resources to help you make informed insurance decisions
        </p>
        <InsuranceServices/>
      </div>
      </div>
  )
}

export default page