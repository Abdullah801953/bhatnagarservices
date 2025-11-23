import HeroSection from '@/components/HeroSection'
import InsuranceServices from '@/components/InsuranceServices'
import IndustryPartners from '@/components/IndustryPartners'
import {StatsSection} from '@/components/StatsSection'
import React from 'react'
import WhyChooseUs from '@/components/WhyChooseUs'
import TrustedByThousands from '@/components/TrustedByThousands'
import PremiumCalculators from '@/components/premiumCalculator'
import ServicesExcellence from '@/components/ServicesExcellence'
import Support from '@/components/Support'
import LatestBlogs from '@/components/LatestBlogs'
import OurClients from '@/components/OurClients'
import PersonalAssistance from '@/components/PersonalAssistanceMinimal'


const page = () => {
  return (
    <div>
      <HeroSection/>
      <StatsSection/>
      <InsuranceServices/>
      <IndustryPartners/>
      <WhyChooseUs/>
      <TrustedByThousands badgeTitle={"Trusted by Thousands"} heading={"Our Numbers Speak"}/>
      <PremiumCalculators/>
      <ServicesExcellence/>
      <Support/>
      <LatestBlogs/>
      <OurClients/>
      <PersonalAssistance/>
    </div>
  )
}

export default page