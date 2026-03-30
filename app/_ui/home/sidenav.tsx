'use client'
import { usePathname } from 'next/navigation'
import Image from "next/image";
import Link from 'next/link';

export default function Page() {
  const path = usePathname()
  let home = "home"
  let todays = "calendar"
  let timeBlocking = "document-text"
  let profile = "profile-2user"
  if (path.includes('/today') || path.includes('/pomodoro')) {
    todays = todays + "-active"
  } else if (path.includes("/time-blocking")) {
    timeBlocking = timeBlocking + "-active"
  } else if (path.includes('/menu')) {
    profile = profile + "-active"
  } else {
    home = home + "-active"
  }
  return (
    <nav className='fixed bottom-0 h-[56px] w-[375px] min-[1920px]:top-[23px] min-[1920px]:w-[1920px] flex justify-center items-center'>
      <div
        className="min-[1920px]:w-[348px] min-[1920px]:h-[66px] min-[1920px]:left-[786px] min-[1920px]:top-[23px] min-[1920px]:bg-[#EEE9FF] min-[1920px]:rounded-[20px]"
      >
        <Image
          loading="eager"
          src={"/img/background/nav.png"}
          width={375}
          height={56}
          alt="Navigation"
          className="min-[1920px]:hidden"
        />
        <div className="absolute min-[1920px]:relative w-[100%] h-[100%] bottom-0 flex flex-row justify-around items-center ">
        <Link href={'/home'} className='relative w-[24px] h-[24px] min-[1920px]:w-[40px] min-[1920px]:h-[40px]'>
          <Image preload fill src={`/img/sidenav/${home}.png`} sizes="(max-width: 1920px) 40px, 24px" alt="Home" className='hover:drop-shadow-[0px_6px_6px_rgba(95,51,225,0.35)]'/>
        </Link>        
        <Link href={'/home/today'} className='relative w-[24px] h-[24px] min-[1920px]:w-[40px] min-[1920px]:h-[40px]'>
          <Image preload fill src={`/img/sidenav/${todays}.png`} sizes="(max-width: 1920px) 40px, 24px" alt="Calendar" className='hover:drop-shadow-[0px_6px_6px_rgba(95,51,225,0.35)]'/>
        </Link>        
        <div className="w-[24px] h-[24px] min-[1920px]:hidden"></div>
        <Link href={'/home/time-blocking'} className='relative w-[24px] h-[24px] min-[1920px]:w-[40px] min-[1920px]:h-[40px]'>
          <Image preload fill src={`/img/sidenav/${timeBlocking}.png`} sizes="(max-width: 1920px) 40px, 24px" alt="Document-text" className='hover:drop-shadow-[0px_6px_6px_rgba(95,51,225,0.35)]'/>
        </Link>        
        <Link href={'/home/menu'} className='relative w-[24px] h-[24px] min-[1920px]:w-[40px] min-[1920px]:h-[40px]'>
          <Image preload fill src={`/img/sidenav/${profile}.png`} sizes="(max-width: 1920px) 40px, 24px" alt="Profile-2user" className='hover:drop-shadow-[0px_6px_6px_rgba(95,51,225,0.35)]'/>
        </Link>        
      </div>
      </div>
    </nav>
  );
}
