import Link from "next/link";
import { getAuth } from "../../../_auth/cookie";
import Notification from "../../../_ui/home/notification";
import Back from "../../../_ui/home/today/back";
import Image from "next/image";

export default async function Menu() {
  const { user } = await getAuth();
  if (user) {
    return (
      <div className="absolute top-0 w-[375px] min-[1920px]:w-[1920px]">
        <Back />
        <Notification user={user} />
        <div className="absolute top-[28px] min-[1920px]:top-[93px] w-[375px] min-[1920px]:w-[1920px] flex flex-col justify-center items-center text-center">
          <header className="  ">
            <h1 className="relative h-[24px] min-[1920px]:h-[40px] font-[600] text-[19px] min-[1920px]:text-[32px] leading-[24px] min-[1920px]:leading-[40px] text-[#24252C] min-[1920px]:text-left min-[1920px]:left-[49px]">
              Menu
            </h1>
          </header>
          <section className="mt-[302px] h-[105px] w-[328px] flex flex-row flex-wrap gap-x-[20px] gap-y-[17px]">
            <Link 
              href={'/home/settings'}
              className="w-[154px] h-[44px] bg-[#FFFFFF] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-row justify-center items-center pointer"
            >
              <Image 
                src={'/img/menu/setting-2.png'}
                width={24}
                height={24}
                alt="Settings"
              />
              <div className="h-[17px] ml-[6px] font-[600] leading-[18px] text-[14px] text-[#000000]">Settings</div>
            </Link>
            <Link 
              href={'/home/today'}
              className="w-[154px] h-[44px] bg-[#FFFFFF] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-row justify-center items-center pointer"
            >
              <Image 
                src={'/img/menu/calendar.png'}
                width={24}
                height={24}
                alt="Tasks"
              />
              <div className="h-[17px] ml-[6px] font-[600] leading-[18px] text-[14px] text-[#000000]">Tasks</div>
            </Link>
            <Link 
              className="w-[154px] h-[44px] bg-[#FFFFFF] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-row justify-center items-center pointer"
              href={'/home/pomodoro'}
            >
              <Image 
                src={'/img/menu/timer-start.png'}
                width={24}
                height={24}
                alt="Pomodoro"
              />
              <div className="h-[17px] ml-[6px] font-[600] leading-[18px] text-[14px] text-[#000000]">Pomodoro</div>
            </Link>
            <Link 
              href={'/home/time-blocking'}
              className="w-[154px] h-[44px] bg-[#FFFFFF] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px] flex flex-row justify-center items-center pointer"
            >
              <Image 
                src={'/img/menu/save-add.png'}
                width={24}
                height={24}
                alt="Settings"
              />
              <div className="h-[17px] ml-[6px] font-[600] leading-[18px] text-[14px] text-[#000000]">Time Blocking</div>
            </Link>
          </section>
        </div>
      </div>
    )
  }
}