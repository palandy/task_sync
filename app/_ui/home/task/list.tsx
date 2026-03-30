'use client'
import { typeTask } from "../../../_lib/definitions";
import Image from "next/image";
import Status from "./status";
import { useContext } from "react";
import { FilterContext } from "../../../_lib/context";

export default function TasksPage({tasks}: {tasks: typeTask[]}) {
  let filteredTasks = tasks
  const filterContext = useContext(FilterContext) 
  if (filterContext !== null) {
    if (filterContext.filter) {
      const filter = filterContext.filter
      if (filter.filter !== 'All') {
        filteredTasks = tasks.filter(task => task.priority == filter.filter)
      }
    }
  }
  const taskList = filteredTasks.map(task =>
    <div key={task.id} className="mb-[16px] pl-[16px] pr-[12px] w-[331px] h-[94px] bg-[#fff] shadow-[0px_4px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-col">
      <div className="h-[64px] flex flex-row">
        <p className="h-[46px] w-[280px] mt-[18px] text-[14px] font-[400] leading-[18px] text-[#24252C] text-left">
          {task.title}
        </p>
        <Status task={task} />
      </div>
      <div className="h-[30px] flex flex-row items-center justify-between">
        <div className="flex flex-row">
          <Image
            src={"/img/task/Time-Circle.png"}
            width={14}
            height={14}
            alt="Time"
            style={{ width: '14px', height: '14px' }}
          />
          <div className="ml-[6px] w-[49px] h-[14px] font-[400] text-[11px] leading-[14px] text-[#AB94FF]">
            10:00 AM
          </div>
        </div>
        <div className={`px-[10px] h-[14px] font-[400] text-[9px] leading-[11px] rounded-[7px] 
            ${task.priority === 'High' ? 'bg-[#FFE9E1] text-[#FF7D53]' : ''}
            ${task.priority === 'Medium' ? 'bg-[#EDE8FF] text-[#5F33E1]' : ''}
            ${task.priority === 'Low' ? 'bg-[#E3F2FF] text-[#0087FF]' : ''}
          `}>
          {task.priority}
        </div>
      </div>
    </div>
  )
  return taskList
}
