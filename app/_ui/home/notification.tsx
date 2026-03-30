import Image from "next/image";
import { typeUser } from "../../_lib/definitions";
import { getCountTodayTasksByUserId } from "../../_lib/task";

export default async function Notification({user}:{user: typeUser}) {
  const count = await getCountTodayTasksByUserId(user.id)
  let e
  (count>0) ? e = true : e = false
  return (
    <div className="absolute right-[22px] top-[28px] min-[1920]:right-[54px] min-[1920px]:top-[37px] w-[24px] h-[24px] flex flex-row justify-end">
      <Image
        src={"/img/notification.svg"}
        width={24}
        height={24}
        alt="Notification"
        className="w-[24px] h-auto"
        style={{ width: '100%', height: 'auto' }}
      />
      <div className={`absolute right-[3px] w-[8px] h-[8px]  bg-[#5F33E1] rounded-full ${!e ? 'hidden' : ''}`}></div> 
    </div>
  );
}
