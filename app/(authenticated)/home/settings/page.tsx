import SettingsForm from "../../../_ui/home/settings/settings";
import { getPomodoro } from "../../../_actions/settings";
import { getAuth } from "../../../_auth/cookie";
import Notification from "../../../_ui/home/notification";
import Back from "../../../_ui/home/today/back";

export default async function Menu() {
  const { user } = await getAuth();
  if (user) {
    const pomodoro = await getPomodoro()
    return (
      <div className="absolute top-0 w-[375px] min-[1920px]:w-[1920px]">
        <Back />
        <Notification user={user} />
        <div className="absolute top-[28px] min-[1920px]:top-[93px] w-[375px] min-[1920px]:w-[1920px] flex flex-col justify-center items-center text-center">
          <header className="  ">
            <h1 className="relative h-[24px] min-[1920px]:h-[40px] font-[600] text-[19px] min-[1920px]:text-[32px] leading-[24px] min-[1920px]:leading-[40px] text-[#24252C] min-[1920px]:text-left min-[1920px]:left-[49px]">
              Settings
            </h1>
          </header>
          <SettingsForm user={user} pomodoro={pomodoro}/>
        </div>
      </div>
    )
  }
}
