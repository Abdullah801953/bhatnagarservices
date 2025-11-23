import React from 'react'
import { PlanHeading } from './plan hero/PlanHeading'
import { PlanActions } from './plan hero/PlanActions'

const PlanHeroSection = ({ heading, title, btntext1, btntext2 }) => {
  return (
    <div className='max-w-7xl mt-30'>
     <PlanHeading heading={heading} title={title}/>
     <PlanActions btntext1={btntext1} btntext2={btntext2}/>
    </div>
  )
}

export default PlanHeroSection