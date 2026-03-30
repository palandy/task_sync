import { getCountTodayTasksByUserId, getTodayTasksByUserId } from "../../_lib/task";
import { typeUser } from "../../_lib/definitions";
import TasksPage from "./task/list";

export default async function TodayTasks({ user }: { user: typeUser }) {
  const id = user.id
  const [count, tasks] = await Promise.all([getCountTodayTasksByUserId(id), getTodayTasksByUserId(id)])
  return (
    <section id="tasks" className="mt-[20px] min-[1920px]:mt-[118px] flex flex-col items-center">
      <div className="w-[100%] mt-[3px] flex flex-row items-center">
        <h1 className="
            h-[24px] 
            text-[#24252C] 
            font-[600] 
            text-[19px] 
            leading-[24px] 
            text-left 
            min-[1920px]:h-[40px]
            min-[1920px]:text-[32px]
            min-[1920px]:leading-[40px]
          ">
          Today’s Tasks
        </h1>
        <div className="w-[16px] h-[16px] ml-[6px] bg-[#EEE9FF] text-[#5F33E1] font-[400] text-[11px] leading-[14px] rounded-full text-center">
          {count}
        </div>
      </div>
      <div className="mt-[21px] flex flex-col items-center">
        <TasksPage tasks={tasks}/>
      </div>
    </section>
  );
}
