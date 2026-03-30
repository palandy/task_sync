'use client'
import BackgroundImage from '../../_ui/backgroundImage';
import SideNav from '../../_ui/home/sidenav';
import Do from '../../_ui/home/do';
import { usePathname } from 'next/navigation';
 
export default function LayoutHome({ newTask, children }: { newTask: React.ReactNode, children: React.ReactNode }) {
  const path = usePathname()
  let urlPath = '/home/new'
  let imagePath = 'add.svg'
  if (path.includes('/pomodoro')) {
    urlPath=""
    imagePath="play.svg"
  } else if (path.includes('/settings')) {
    urlPath=""
    imagePath="Vector.svg"
  }
  return (
    <main className="w-[375px] h-[812px] min-[1920px]:w-[1923px] flex flex-col justify-center ">
      <BackgroundImage />
      {children}
      <SideNav />        
      <Do urlPath={urlPath} imagePath={'/img/do/' + imagePath} classNames='' component='Link'/>      
      {newTask}
    </main>
  );
}