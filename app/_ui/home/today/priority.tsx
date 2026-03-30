'use client'
import { useContext, useState } from "react";
import { FilterContext} from "../../../_lib/context"

export default function Priority() {
  const [activeAll, setActiveAll] = useState(true)
  const [activeHigh, setActiveHigh] = useState(false);
  const [activeMedium, setActiveMedium] = useState(false);
  const [activeLow, setActiveLow] = useState(false);
  const {filter, setFilter} = useContext(FilterContext)
  const allClick = () => {
    setActiveAll(true)
    setActiveHigh(false);
    setActiveMedium(false);
    setActiveLow(false);
    setFilter({filter: 'All'})
  }
  const highClick = () => {
    setActiveAll(false)
    setActiveHigh(true);
    setActiveMedium(false);
    setActiveLow(false);
    setFilter({filter: 'High'})
  }
  const mediumClick = () => {
    setActiveAll(false)
    setActiveHigh(false);
    setActiveMedium(true);
    setActiveLow(false);
    setFilter({filter: 'Medium'})
  }
  const lowClick = () => {
    setActiveAll(false)
    setActiveHigh(false);
    setActiveMedium(false);
    setActiveLow(true);
    setFilter({filter: 'Low'})
  }
  return (
    <section id="priority" className="mt-[32px] relative h-[34px] flex flex-row justify-center gap-x-[12px] text-[14px] leading-[18px] ">
      <div
        className={`w-[66px] h-[34px] rounded-[9px] flex justify-center items-center pointer 
                bg-${activeAll ? '[#5F33E1] font-[600] text-[#FFFFFF]' : '[#EDE8FF] font-[400] text-[#5F33E1]'}`}
        onClick={allClick}
      >
        <p className="h-[18px]">All</p>
      </div>
      <div
        className={`w-[74px] h-[34px] rounded-[9px] flex justify-center items-center pointer 
                bg-${activeHigh ? '[#5F33E1] font-[600] text-[#FFFFFF]' : '[#EDE8FF] font-[400] text-[#5F33E1]'}`}
        onClick={highClick}
      >
        <p className="h-[18px]">High</p>
      </div>
      <div
        className={`w-[90px] h-[34px] rounded-[9px] flex justify-center items-center pointer 
                bg-${activeMedium ? '[#5F33E1] font-[600] text-[#FFFFFF]' : '[#EDE8FF] font-[400] text-[#5F33E1]'}`}
        onClick={mediumClick}
      >
        <p className="h-[18px]">Medium</p>
      </div>
      <div
        className={`w-[60px] h-[34px] rounded-[9px] flex justify-center items-center pointer 
                bg-${activeLow ? '[#5F33E1] font-[600] text-[#FFFFFF]' : '[#EDE8FF] font-[400] text-[#5F33E1]'}`}
        onClick={lowClick}
      >
        <p className="h-[18px]">Low</p>
      </div>
    </section>
  )
}