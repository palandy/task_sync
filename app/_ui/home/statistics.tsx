import { typeUser } from "../../_lib/definitions";
import {
  getCountAllTasksByUserId,
  getCountCompletedTasksByUserId,
  getCountTodayTasksByUserId,
  getCountWeekTasksByUserId,
} from "../../_lib/task";

export default async function Statistics({ user }: { user: typeUser }) {
  const id = user.id;
  const countTasks = getCountAllTasksByUserId(id)
  const completedTasks = getCountCompletedTasksByUserId(id)
  const todaysTasks = getCountTodayTasksByUserId(id)
  const weekTasks = getCountWeekTasksByUserId(id)
  return (
    <div className="text-left">
      <h1 className="mt-[27px] min-[1920px]:mt-[38px] text-[#000000] leading-[14px] text-[19px] min-[1920px]:text-[32px] min-[1920px]:leading-[40px] font-[600] h-[24px] min-[1920px]:h-[40px]">
        Statistics
      </h1>
      <div className="mt-[11px] min-[1920px]:mt-[23px] flex flex-row flex-wrap w-[331px] min-[1920px]:w-[666px] gap-x-[21px] min-[1920px]:gap-x-[39px] gap-y-[17px] min-[1920px]:gap-y-[25px]">
        <div className={"bg-[#FFFFFF] shadow-[0_4px_32px_rgba(0,0,0,0.04)] rounded-[15px] flex flex-col  "
          + "w-[155px] h-[94px] px-[12px] "
          + "min-[1920px]:w-[286px] min-[1920px]:h-[141px] min-[1920px]:px-[22px]      "}>
          <div className="mt-[11px] w-[100%] h-[18px] min-[1920px]:h-[27px] font-[400] text-[14px] leading-[18px] min-[1920px]:text-[24px] min-[1920px]:leading-[30px] text-[#24252C]">
            Total
          </div>
          <div className="mt-[9px] min-[1920px]:mt-[5px] w-[100%] h-[40px] min-[1920px]:h-[60px] font-[600] text-[32px] min-[1920px]:text-[64px] min-[1920px]:leading-[80px] leading-[40px] text-[#24252C]">
            {countTasks}
          </div>
        </div>
        <div className={"bg-[#5F33E1] shadow-[0_4px_32px_rgba(0,0,0,0.04)] rounded-[15px] flex flex-col  "
          + "w-[155px] h-[94px] px-[12px] "
          + "min-[1920px]:w-[286px] min-[1920px]:h-[141px] min-[1920px]:px-[22px]      "}>
          <div className="mt-[11px] w-[100%] h-[18px] min-[1920px]:h-[27px] font-[400] text-[14px] leading-[18px] min-[1920px]:text-[24px] min-[1920px]:leading-[30px] text-[#FFFFFF]">
            Completed tasks
          </div>
          <div className="mt-[9px] min-[1920px]:mt-[5px] w-[100%] h-[40px] min-[1920px]:h-[60px] font-[600] text-[32px] leading-[40px] min-[1920px]:text-[64px] min-[1920px]:leading-[80px] text-[#FFFFFF]">
            {completedTasks}
          </div>
        </div>
        <div className={"bg-[#5F33E1] shadow-[0_4px_32px_rgba(0,0,0,0.04)] rounded-[15px] flex flex-col "
          + "w-[155px] h-[94px] px-[12px] "
          + "min-[1920px]:w-[286px] min-[1920px]:h-[141px] min-[1920px]:px-[22px]      "}>
          <div className="mt-[11px] w-[100%] h-[18px] min-[1920px]:h-[27px] font-[400] text-[14px] leading-[18px] min-[1920px]:text-[24px] min-[1920px]:leading-[30px] text-[#FFFFFF]">
            Today tasks
          </div>
          <div className="mt-[9px] min-[1920px]:mt-[5px] w-[100%] h-[40px] min-[1920px]:h-[60px] font-[600] text-[32px] leading-[40px] min-[1920px]:text-[64px] min-[1920px]:leading-[80px] text-[#FFFFFF]">
            {todaysTasks}
          </div>
        </div>
        <div className={"bg-[#FFFFFF] shadow-[0_4px_32px_rgba(0,0,0,0.04)] rounded-[15px] flex flex-col "
          + "w-[155px] h-[94px] px-[12px] "
          + "min-[1920px]:w-[286px] min-[1920px]:h-[141px] min-[1920px]:px-[22px]      "}>
          <div className="mt-[11px] w-[100%] h-[18px] min-[1920px]:h-[27px] font-[400] text-[14px] leading-[18px] min-[1920px]:text-[24px] min-[1920px]:leading-[30px] text-[#24252C]">
            Week tasks
          </div>
          <div className="mt-[9px] min-[1920px]:mt-[5px] w-[100%] h-[40px] min-[1920px]:h-[60px] font-[600] text-[32px] leading-[40px] min-[1920px]:text-[64px] min-[1920px]:leading-[80px] text-[#24252C]">
            {weekTasks}
          </div>
        </div>
      </div>
    </div>
  );
}

