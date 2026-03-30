'use client'
import { useState } from "react";
import { typeTask } from "../../../_lib/definitions";
import statusToggle from "../../../_actions/status-toggle";

export default function Status({task}: {task: typeTask}) {
  const [statusTask, setStatusTask] = useState(task.completed)
  function statusClick() {
    statusToggle(task.id, !task.completed)
    setStatusTask(!statusTask)
  }
  return (
    <div data-tooltip='status' title="status"
      className={`mt-[12px] mr-0 w-[24px] h-[24px] rounded-[7px] hover:cursor-pointer 
      ${task.priority === "High" ? "bg-[#FFE9E1] text-[#FF7D53]" : ""}
      ${task.priority === "Medium" ? "bg-[#EDE8FF] text-[#5F33E1]" : ""}
      ${task.priority === "Low" ? "bg-[#E3F2FF] text-[#0087FF]" : ""}              
      `}
      onClick={statusClick}
    >
      {statusTask ? 'v': ''}
    </div>
  );
}
