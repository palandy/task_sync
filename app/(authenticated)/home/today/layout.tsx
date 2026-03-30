'use client'
import { useState } from "react";
import { FilterContext } from "../../../_lib/context";

export default function LayoutToday({ children }: { children: React.ReactNode }) {
  const [filter, setFilter] = useState(null)
  // console.log(filter)
  return (
      <FilterContext value={{filter, setFilter}}>
        {children}
      </FilterContext>
  )
}