import Back from "../../../_ui/home/today/back";
import Notification from "../../../_ui/home/notification";
import { getAuth } from "../../../_auth/cookie";
import { getTodayTasksByUserId } from "../../../_lib/task";
import Priority from "../../../_ui/home/today/priority";
import TasksPage from "../../../_ui/home/task/list";

function myDate(offset: number) {
  const date = new Date()
  date.setDate(date.getDate() + offset);
  const mounth = date.toLocaleString('en-US', { month: 'long' });
  const day = date.getDate()
  const dayWeek = date.toLocaleString('en-US', { weekday: 'short' });
  return { mounth, day, dayWeek }
}
export default async function Todays() {
  const { user } = await getAuth();
  if (user) {
    const tasks = await getTodayTasksByUserId(user.id)
    return (
      <div className="absolute top-0 w-[375px] min-[1920px]:w-[1920px]">
        <Back />
        <Notification user={user} />
        <div className="absolute top-[28px] min-[1920px]:top-[93px] flex flex-col justify-center">
          <header className=" ">
            <h1 className="relative h-[24px] font-[600] text-[19px] leading-[24px] text-[#24252C] min-[1920px]:hidden">
              Today’s Tasks
            </h1>
            <h1 className="hidden relative min-[1920px]:inline h-[40px] left-[49px] font-[600] text-[32px] leading-[40px] text-[#24252C] text-left">
              Tasks
            </h1>
          </header>
          <section id="calendare" className="mt-[32px]  h-[84px] flex flex-row justify-center gap-x-[12px]"
          >
            <div className="w-[64px] h-[84px] bg-[#FFFFFF] shadow-[0px_4px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-col justify-center gap-y-[8px]"
            >
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(-2).mounth}</div>
              <div className="h-[24px] font-[600] text-[19px] leading-[24px] text-[#24252C]">{myDate(-2).day}</div>
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(-2).dayWeek}</div>
            </div>
            <div className="w-[64px] h-[84px] bg-[#FFFFFF] shadow-[0px_4px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-col justify-center gap-y-[8px]"
            >
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(-1).mounth}</div>
              <div className="h-[24px] font-[600] text-[19px] leading-[24px] text-[#24252C]">{myDate(-1).day}</div>
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(-1).dayWeek}</div>
            </div>
            <div className="w-[64px] h-[84px] bg-[#5F33E1] rounded-[15px] flex flex-col justify-center gap-y-[8px]"
            >
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#FFFFFF]">{myDate(0).mounth}</div>
              <div className="h-[24px] font-[600] text-[19px] leading-[24px] text-[#FFFFFF]">{myDate(0).day}</div>
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#FFFFFF]">{myDate(0).dayWeek}</div>
            </div>
            <div className="w-[64px] h-[84px] bg-[#FFFFFF] shadow-[0px_4px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-col justify-center gap-y-[8px]"
            >
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(1).mounth}</div>
              <div className="h-[24px] font-[600] text-[19px] leading-[24px] text-[#24252C]">{myDate(1).day}</div>
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(1).dayWeek}</div>
            </div>
            <div className="w-[64px] h-[84px] bg-[#FFFFFF] shadow-[0px_4px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-col justify-center gap-y-[8px]"
            >
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(2).mounth}</div>
              <div className="h-[24px] font-[600] text-[19px] leading-[24px] text-[#24252C]">{myDate(2).day}</div>
              <div className="h-[14px] font-[400] text-[11px] leading-[14px] text-[#24252C]">{myDate(2).dayWeek}</div>
            </div>
          </section>
          <Priority/>
          <section id="tasks" className="w-[375px] mt-[24px] flex flex-col items-center ">
            <TasksPage tasks={tasks}/>
          </section>
        </div>
      </div>
    );
  }
}
