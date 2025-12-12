import React from 'react'
import Heading from 
'../Heading/Heading'
import { TbCircleNumber1Filled,TbCircleNumber2Filled,TbCircleNumber3Filled,TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlant, } from "react-icons/pi";
import { SlBadge } from "react-icons/sl";
import { BsTruck } from "react-icons/bs";


const Process = () => {

const renderSteps=steps.map(item=>{
  return(<div className={`w-full md:flex-1 md:basis-[250px] lg:basis-[300px] ${item.id % 2 === 0 ? 'md:-mt-[120px]' : ''}`}>
      <span className='flex justify-center items-center w-14 h-14 md:w-16 md:h-16 lg:w-18 lg:h-18 mx-auto rounded-full text-4xl md:text-5xl lg:text-8xl bg-zinc-800 text-white outline-2 lg:outline-[3px] outline-offset-3 md:outline-offset-4 lg:outline-offset-7 outline-zinc-800 outline-dashed mb-4 md:mb-6 lg:mb-8'>{item.number}</span>
      <div className='flex items-start md:flex-col gap-4 md:gap-0 px-4 md:px-0 py-4 md:py-0'>
        
          <span className='flex justify-center items-center text-2xl md:text-3xl lg:text-3xl bg-linear-to-b from-orange-400 to-orange-500 text-white w-14 h-14 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full shrink-0 md:mx-auto md:mb-4 lg:mb-6'>{item.icon}</span>
        
        <div className='flex-1 md:text-center'>
          <h4 className='text-zinc-800 text-lg md:text-lg lg:text-2xl font-bold'>{item.title}</h4>
          <p className='text-zinc-600 text-sm md:text-sm lg:text-base mt-1 md:mt-2'>{item.para}</p>
        </div>

      </div>
    </div>

  )
})



  return (
    <section>
      <div className='max-w-[1400px] mx-auto px-10 py-20'>
        <div className='w-fit mr-auto'>
        <Heading highlight="Our" heading="Process"/>
        </div>
        <div className='flex flex-col md:flex-row items-center justify-center gap-0 md:gap-5 mt-10 sm:mt-16 md:mt-20 pt-5 sm:pt-8 md:pt-[50px] px-0 sm:px-6 md:px-10 py-0 sm:py-16 md:py-20 relative'>
          {renderSteps}

        </div>
      </div>
    </section>
  )
}

export default Process


const steps=[
  {
    id:1,
    number:<TbCircleNumber1Filled />,
    title:'Sourcing',
    para:'It is a long established fact that a render',
    icon:<PiPlant/>,

  },
  {
    id:2,
    number:<TbCircleNumber2Filled />,
    title:'Manufacturing',
    para:'It is a long established fact that a render',
    icon:<PiFactory/>,

  },
  {
    id:3,
    number:<TbCircleNumber3Filled />,
    title:'Quality Control',
    para:'It is a long established fact that a render',
    icon:<SlBadge />,

  },
  {
    id:4,
    number:<TbCircleNumber4Filled />,
    title:'Logistics',
    para:'It is a long established fact that a render',
    icon:<BsTruck />,

  },


]


